import { ReactNode } from "react";
import { Shield } from "lucide-react";

/** Full-screen brand background (sign-in pages and the startup loader). */
export const BrandBackdrop = ({ children }: { children: ReactNode }) => (
  <div
    className="min-h-screen flex items-center justify-center w-full bg-background-color"
    style={{
      backgroundImage:
        "radial-gradient(60% 50% at 50% 0%, #08a5ca33, transparent), radial-gradient(40% 40% at 100% 100%, #063849aa, transparent)",
    }}
  >
    {children}
  </div>
);

/** Shield mark + GEMINI SECURE wordmark. */
export const BrandLogo = () => (
  <div className="flex items-center gap-3">
    <div className="size-11 rounded-xl bg-[#009ee2] flex items-center justify-center shadow-sm">
      <Shield className="size-6 text-white" strokeWidth={2.2} />
    </div>
    <span className="text-2xl sm:text-3xl font-bold tracking-wide text-base-color">
      GEMINI <span className="text-secondbase-color">SECURE</span>
    </span>
  </div>
);
