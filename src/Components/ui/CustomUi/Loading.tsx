import { BrandBackdrop, BrandLogo } from "@/Components/Shared/BrandScreen";
import ShieldLoader from "./ShieldLoader";

/** Full-screen loader shown while the app starts and the session is checked. */
const Loading = () => (
  <BrandBackdrop>
    <div className="flex flex-col items-center gap-10 px-4">
      <BrandLogo />
      <ShieldLoader size="lg" label="Securing your session..." />
    </div>
  </BrandBackdrop>
);

export default Loading;
