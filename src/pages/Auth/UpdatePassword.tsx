import AuthLayout from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { FormPassword } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import { useResetPasswordMutation } from "@/redux/features/auth/authApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { clearResetFlow, getForgotEmail, getResetToken } from "@/utils/authSession";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaArrowLeftLong } from "react-icons/fa6";
import { MdPassword } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { changePasswordSchema, ChangePasswordFormValues } from "@/schemas/changePassword";

const UpdatePassword = () => {
    const form = useForm<ChangePasswordFormValues>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {
            password: "",
            confirmPassword: "",
        },
    });

    const router = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [resetPassword] = useResetPasswordMutation();
    const [email] = useState(getForgotEmail);
    const [resetToken] = useState(getResetToken);

    useEffect(() => {
        if (!email || !resetToken) router("/forgot-password", { replace: true });
    }, [email, resetToken, router]);

    const onFinish = async (data: ChangePasswordFormValues) => {
        if (!email || !resetToken) return;

        const res = await tryCatchWrapper(
            resetPassword,
            {
                body: {
                    email,
                    password: data.password,
                    password_confirmation: data.confirmPassword,
                    reset_token: resetToken,
                },
            },
            { toastLoadingMessage: "Resetting password...", setLoading: setIsSubmitting }
        );
        if (!res?.success) return;

        form.reset();
        clearResetFlow();
        router("/sign-in", { replace: true });
    };
    return (
        <AuthLayout
            subtitle="Reset your password"
            cardTitle="Reset password"
            cardDescription="Choose a strong password to protect your account."
        >
            <form noValidate onSubmit={form.handleSubmit(onFinish)}>
                <FieldGroup>
                    <FormPassword
                        prefix={<MdPassword size={18} />}
                        control={form.control}
                        name="password"
                        label="New Password"
                        placeholder="Enter your password"
                        inputClassName="bg-background-color! border-base-color/20!"
                    />
                    <FormPassword
                        prefix={<MdPassword size={18} />}
                        control={form.control}
                        name="confirmPassword"
                        label="Confirm New Password"
                        placeholder="Enter your password"
                        inputClassName="bg-background-color! border-base-color/20!"
                    />
                    <Button variant="secondary" className="w-full bg-secondbase-color! text-background-color! hover:bg-secondbase-color/85! font-semibold" type="submit" disabled={isSubmitting}>
                        Reset Password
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
export default UpdatePassword;
