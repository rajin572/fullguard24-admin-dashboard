import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "../ui/sidebar";
import { NavGroup } from "./nav-group";
import { NavUser } from "./nav-user";
import { adminRoutes } from "@/Routes/admin.route";
import useUserData from "@/hooks/useUserData";
import { IJwtPayload } from "@/types";
import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

export function AppSidebar() {
  const liveUser = useUserData();

  const userData: IJwtPayload = liveUser ?? {
    userId: "1",
    fullName: "Colin Sterling",
    email: "colin.sterling@geminisecure.com",
    role: "Super Admin",
    phone: "+1 876 555-0100",
    profileImage: null,
  };

  return (
    <Sidebar
      collapsible="icon"
      variant="sidebar"
      className="border-r border-[#18233c] bg-[#0b1325] select-none"
    >
      {/* SIDEBAR HEADER */}
      <SidebarHeader className="p-4 pb-2">
        <Link
          to="/admin/command-centre"
          className="flex items-center gap-3 px-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
        >
          <div className="size-9 rounded-xl bg-[#009ee2] flex items-center justify-center text-white shrink-0 shadow-sm">
            <Shield className="size-5 text-white" strokeWidth={2.2} />
          </div>
          <div className="flex flex-col min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="font-bold text-[15px] tracking-wide text-white leading-tight">
              GEMINI SECURE
            </span>
            <span className="text-[10px] font-semibold text-[#00c8e0] tracking-wider uppercase leading-none mt-1">
              SUPER ADMIN CORE
            </span>
          </div>
        </Link>
        <div className="border-b border-[#18233c] mt-3 mx-1 group-data-[collapsible=icon]:hidden" />
      </SidebarHeader>

      {/* SIDEBAR CONTENT - NAVIGATION MODULES */}
      <SidebarContent className="px-3 py-1 overflow-x-hidden">
        {adminRoutes?.map((props) => (
          <NavGroup key={props.title || "main-nav"} {...props} />
        ))}
      </SidebarContent>

      {/* SIDEBAR FOOTER - PROFILE */}
      <SidebarFooter className="p-3 pt-2 border-t border-[#18233c]/60">
        <NavUser user={userData} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
