import { useState } from "react";
import { KeyRound, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "../ui/sidebar";
import { IAuthUser } from "@/types";
import { getImageUrl } from "@/helpers/config/envConfig";
import useLogout from "@/hooks/useLogout";
import ChangePasswordModal from "./ChangePasswordModal";

export function NavUser({ user }: { user: IAuthUser | null }) {
  const { isMobile } = useSidebar();
  const handleLogout = useLogout();
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  const fullName = [user?.first_name, user?.last_name].filter(Boolean).join(" ");
  const role = user?.role?.name ?? "";
  const email = user?.email ?? "";
  const avatarSrc = user?.avatar
    ? /^https?:\/\//.test(user.avatar)
      ? user.avatar
      : `${getImageUrl()}${user.avatar}`
    : undefined;

  const avatarFallback = fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="h-auto p-2.5 rounded-xl border border-white/10 bg-[#0d162b] transition-colors hover:bg-white/5 data-[state=open]:bg-white/10 cursor-pointer w-full"
            >
              <Avatar className="size-9 rounded-full bg-[#032838] border border-[#0891b2]/40 text-[#00bcd4] shrink-0">
                {avatarSrc && <AvatarImage src={avatarSrc} alt={fullName} />}
                <AvatarFallback className="rounded-full bg-[#032838] text-[#00bcd4] font-bold text-xs">
                  {avatarFallback}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-start leading-tight min-w-0 flex-1 ml-1">
                <span className="truncate font-bold text-white text-sm">
                  {fullName}
                </span>
                <span className="truncate text-xs font-medium text-[#00bcd4] mt-0.5">
                  {role}
                </span>
              </div>
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-60 rounded-xl bg-[#0b1325] border border-white/10 p-2 shadow-2xl text-white"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={8}
          >
            <DropdownMenuLabel className="p-1 font-normal">
              <div className="flex items-center gap-2.5 px-1 py-1 text-start text-sm">
                <Avatar className="size-8 rounded-full bg-[#032838] border border-[#0891b2]/40 text-[#00bcd4] shrink-0">
                  {avatarSrc && <AvatarImage src={avatarSrc} alt={fullName} />}
                  <AvatarFallback className="rounded-full bg-[#032838] text-[#00bcd4] font-bold text-xs">
                    {avatarFallback}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-start text-sm leading-tight min-w-0">
                  <span className="truncate font-semibold text-white">
                    {fullName}
                  </span>
                  <span className="truncate text-xs text-secondbase-color">
                    {email}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-white/10 my-1.5" />

            <DropdownMenuItem
              className="cursor-pointer text-slate-200 hover:text-white hover:bg-white/5 rounded-lg px-2.5 py-2 flex items-center gap-2 text-sm font-medium transition-colors"
              onClick={() => setIsChangePasswordOpen(true)}
            >
              <KeyRound className="size-4 text-[#00bcd4]" />
              <span>Change password</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              className="cursor-pointer text-[#e53935] hover:text-[#ef5350] hover:bg-[#e53935]/10 rounded-lg px-2.5 py-2 flex items-center gap-2 text-sm font-medium transition-colors"
              onClick={handleLogout}
            >
              <LogOut className="size-4 text-[#e53935]" />
              <span>Sign out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <ChangePasswordModal
          open={isChangePasswordOpen}
          onClose={() => setIsChangePasswordOpen(false)}
        />
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
