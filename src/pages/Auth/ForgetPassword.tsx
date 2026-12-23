import AuthLayout from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { FormInput } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import { useForgotPasswordMutation } from "@/redux/features/auth/authApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { getAccessToken, setForgotEmail } from "@/utils/authSession";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaArrowLeftLong } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { forgetPasswordSchema, ForgetPasswordFormValues } from "@/schemas/forgetPassword";

const ForgotPassword = () => {
    const form = useForm<ForgetPasswordFormValues>({
        resolver: zodResolver(forgetPasswordSchema),
        defaultValues: {
            email: "",
        },
    });

    const router = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [forgotPassword] = useForgotPasswordMutation();

    useEffect(() => {
        if (getAccessToken()) router("/", { replace: true });
    }, [router]);

    const onFinish = async (data: ForgetPasswordFormValues) => {
        const res = await tryCatchWrapper(
            forgotPassword,
            { body: data },
            { toastLoadingMessage: "Sending OTP...", setLoading: setIsSubmitting }
        );
        if (!res?.success) return;

        setForgotEmail(data.email);
        form.reset();
        router("/forgot-password/otp-verify");
    };
    return (
        <AuthLayout
            subtitle="Reset your password"
            cardTitle="Forgot Password?"
            cardDescription="Enter your email address and we will send you a verification code"
        >
            <form noValidate onSubmit={form.handleSubmit(onFinish)}>
                <FieldGroup>
                    <FormInput
                        prefix={<MdOutlineEmail size={18} />}
                        control={form.control}
                        name="email"
                        label="Email Address"
                        placeholder="admin@dashboard.com"
                        inputClassName="bg-background-color! border-base-color/20!"
                    />
                    <Button variant="secondary" className="w-full bg-secondbase-color! text-background-color! hover:bg-secondbase-color/85! font-semibold" type="submit" disabled={isSubmitting}>
                        Send OTP Code
                    </Button>
                </FieldGroup>
            </form>

            <Link
                to="/sign-in"
                className="flex items-center justify-center gap-2 text-sm text-base-color/60 hover:text-base-color transition-colors mt-6"
            >
                <FaArrowLeftLong className="size-3.5" />
                Back to Login
            </Link>
        </AuthLayout>
    );
};
export default ForgotPassword;
