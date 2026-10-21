import { ReactNode } from "react";
import { Shield } from "lucide-react";

interface AuthLayoutProps {
  subtitle: string;
  cardTitle: string;
  cardDescription: string;
  children: ReactNode;
}

const AuthLayout = ({ subtitle, cardTitle, cardDescription, children }: AuthLayoutProps) => {
  return (
    <div
      className="min-h-screen flex items-center justify-center w-full bg-background-color"
      style={{
        backgroundImage:
          "radial-gradient(60% 50% at 50% 0%, #08a5ca33, transparent), radial-gradient(40% 40% at 100% 100%, #063849aa, transparent)",
      }}
    >
      <div className="w-full mx-auto px-4 py-8 max-w-sm sm:max-w-md">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-1 text-center">
            <div className="flex items-center gap-3 mb-2">
              <div className="size-11 rounded-xl bg-[#009ee2] flex items-center justify-center shadow-sm">
                <Shield className="size-6 text-white" strokeWidth={2.2} />
              </div>
              <span className="text-2xl sm:text-3xl font-bold tracking-wide text-base-color">
                GEMINI <span className="text-secondbase-color">SECURE</span>
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-base-color">Admin Portal</h1>
            <p className="text-sm text-base-color/60">{subtitle}</p>
          </div>

          <div className="w-full bg-primary-color rounded-2xl border border-base-color/10 shadow-2xl shadow-black/40 p-6 sm:p-8">
            <h2 className="text-lg font-bold text-base-color">{cardTitle}</h2>
            <p className="text-sm text-base-color/60 mt-1 mb-6">{cardDescription}</p>
            {children}
          </div>

          <p className="text-xs text-base-color/60">
            &copy; {new Date().getFullYear()} Gemini Secure Admin. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
