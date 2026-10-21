import AuthLayout from "@/Components/Shared/AuthLayout";
import { Button } from "@/Components/ui/button";
import { FormInput, FormPassword } from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import useUserData from "@/hooks/useUserData";
// import { useLoginMutation } from "@/redux/features/auth/authApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { zodResolver } from "@hookform/resolvers/zod";
// import Cookies from "js-cookie";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { MdOutlineEmail, MdPassword } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
// import { toast } from "sonner";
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

    // const [login] = useLoginMutation();

    const userExist = useUserData();

    useEffect(() => {
        if (userExist?.role === "admin") {
            router("/", { replace: true });
        }
    }, [router, userExist]);

    const onFinish = async (_data: SignInFormValues) => {
        // const res = await tryCatchWrapper(login, { body: _data }, { toastLoadingMessage: "Signing in..." });
        // if (res?.statusCode === 200 && res?.data?.user?.role === "admin") {
        //     Cookies.remove("gemini_secure_admin_forgetToken");
        //     Cookies.remove("gemini_secure_admin_forgetEmail");
        //     Cookies.remove("gemini_secure_admin_forgetOtpMatchToken");
        //     Cookies.set("gemini_secure_admin_accessToken", res?.data?.accessToken, {
        //         path: "/",
        //         expires: 365,
        //         secure: false,
        //     });
        //     form.reset();
        //     router("/", { replace: true });
        // } else if (res?.statusCode === 200 && res?.data?.user?.role !== "admin") {
        //     form.reset();
        //     toast.error("Access Denied", {
        //         duration: 2000,
        //     });
        // }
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
                            <input type="checkbox" className="accent-secondbase-color" />
                            Remember me
                        </label>
                        <Link to="/forgot-password" className="text-sm text-secondbase-color font-semibold">
                            Forgot password?
                        </Link>
                    </div>

                    <Button variant="secondary" className="w-full bg-secondbase-color! text-background-color! hover:bg-secondbase-color/85! font-semibold" type="submit">
                        Sign In
                    </Button>
                </FieldGroup>
            </form>
        </AuthLayout>
    );
};
export default SignIn;
