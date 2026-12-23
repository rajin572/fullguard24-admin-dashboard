import { useEffect, useState } from "react";
import OTPInput from "react-otp-input";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import AuthLayout from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { OTP_LENGTH, otpSchema } from "@/schemas/otp";
import { useForgotPasswordMutation, useVerifyOtpMutation } from "@/redux/features/auth/authApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { getForgotEmail, setResetToken } from "@/utils/authSession";
import { IVerifyOtpResponse } from "@/types";

const OTPVerify = () => {
  const router = useNavigate();
  const [otp, setOtp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [forgottenEmail] = useState(getForgotEmail);

  const [verifyOtp] = useVerifyOtpMutation();
  const [forgotPassword] = useForgotPasswordMutation();

  useEffect(() => {
    if (!forgottenEmail) router("/forgot-password", { replace: true });
  }, [forgottenEmail, router]);

  const handleOTPSubmit = async () => {
    const parsed = otpSchema.safeParse({ otp });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    if (!forgottenEmail) return;

    const res = (await tryCatchWrapper(
      verifyOtp,
      { body: { email: forgottenEmail, otp: parsed.data.otp, action: "reset_password" } },
      { toastLoadingMessage: "Verifying OTP...", setLoading: setIsSubmitting }
    )) as IVerifyOtpResponse;
    if (!res?.success || !res.data?.reset_token) return;

    setResetToken(res.data.reset_token);
    setOtp("");
    router("/update-password");
  };

  const handleResendOtp = async () => {
    if (!forgottenEmail || isResending) return;
    await tryCatchWrapper(
      forgotPassword,
      { body: { email: forgottenEmail } },
      { toastLoadingMessage: "Resending OTP...", setLoading: setIsResending }
    );
  };

  return (
    <AuthLayout
      subtitle="Reset your password"
      cardTitle="Enter OTP Code"
      cardDescription={`Enter the ${OTP_LENGTH}-digit code sent to your email`}
    >
      <div className="text-center">
        <p className="text-sm text-base-color/60">We sent a {OTP_LENGTH}-digit code to:</p>
        <p className="text-sm font-bold text-base-color mt-1">{forgottenEmail}</p>
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium text-base-color text-center mb-3">Enter OTP Code</p>
        <div className="flex justify-center">
          <OTPInput
            inputStyle="!w-[50px] h-[50px] sm:!w-[56px] sm:!h-[56px] text-lg !bg-primary-color border !border-base-color/30 rounded-lg !mr-2.5 last:!mr-0 !text-base-color"
            value={otp}
            onChange={setOtp}
            numInputs={OTP_LENGTH}
            renderInput={(props) => <input {...props} required />}
          />
        </div>
      </div>

      <p className="text-sm text-base-color/60 text-center mt-4">
        Didn't receive the code?{" "}
        <span
          onClick={handleResendOtp}
          className="text-secondbase-color font-semibold cursor-pointer hover:underline"
        >
          Resend OTP
        </span>
      </p>

      <Button onClick={handleOTPSubmit} disabled={isSubmitting} variant="secondary" className="w-full mt-5 bg-secondbase-color! text-background-color! hover:bg-secondbase-color/85! font-semibold" type="button">
        Verify OTP
      </Button>

      <Link
        to="/forgot-password"
        className="flex items-center justify-center text-sm font-medium text-base-color hover:text-secondbase-color transition-colors mt-4"
      >
        Change Email
      </Link>
    </AuthLayout>
  );
};
export default OTPVerify;
