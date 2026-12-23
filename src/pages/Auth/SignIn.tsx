import AuthLayout from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { FormInput, FormPassword } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import { useLoginMutation } from "@/redux/features/auth/authApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { clearResetFlow, getAccessToken, isAdminUser, setAuthTokens } from "@/utils/authSession";
import { ILoginResponse } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MdOutlineEmail, MdPassword } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { signInSchema, SignInFormValues } from "@/schemas/signIn";

const inputClassName = "bg-background-color! border-base-color/20!";

const SignIn = () => {
    const form = useForm<SignInFormValues>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const router = useNavigate();
    const [remember, setRemember] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [login] = useLoginMutation();

    useEffect(() => {
        if (getAccessToken()) router("/", { replace: true });
    }, [router]);

    const onFinish = async (data: SignInFormValues) => {
        const res = (await tryCatchWrapper(
            login,
            { body: data },
            { toastLoadingMessage: "Signing in...", setLoading: setIsSubmitting }
        )) as ILoginResponse;
        if (!res?.success) return;

        if (!isAdminUser(res.data.user)) {
            toast.dismiss();
            toast.error("Access denied. Admin accounts only.");
            return;
        }

        clearResetFlow();
        setAuthTokens(res.data, remember);
        form.reset();
        router("/", { replace: true });
    };

    return (
        <AuthLayout
            subtitle="Sign in to manage your platform"
            cardTitle="Welcome Back"
            cardDescription="Enter your credentials to access the admin dashboard"
        >
            <form noValidate onSubmit={form.handleSubmit(onFinish)}>
                <FieldGroup>
                    <FormInput
                        prefix={<MdOutlineEmail size={18} />}
                        control={form.control}
                        name="email"
                        label="Email Address"
                        placeholder="admin@dashboard.com"
                        inputClassName={inputClassName}
                    />
                    <FormPassword
                        prefix={<MdPassword size={18} />}
                        control={form.control}
                        name="password"
                        label="Password"
                        placeholder="Enter your password"
                        inputClassName={inputClassName}
                    />

                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 text-sm text-base-color/60 cursor-pointer">
                            <input
                                type="checkbox"
                                className="accent-secondbase-color"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                            />
                            Remember me
                        </label>
                        <Link to="/forgot-password" className="text-sm text-secondbase-color font-semibold">
                            Forgot password?
                        </Link>
                    </div>

                    <Button variant="secondary" className="w-full bg-secondbase-color! text-background-color! hover:bg-secondbase-color/85! font-semibold" type="submit" disabled={isSubmitting}>
                        Sign In
                    </Button>
                </FieldGroup>
            </form>
        </AuthLayout>
    );
};
export default SignIn;
