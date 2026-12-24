import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { getImageUrl } from "@/helpers/config/envConfig";
import { getAvatar } from "@/utils/getAvatar";
import { cn } from "@/lib/utils";

interface GuardAvatarProps {
  name: string;
  avatar?: string | null;
  className?: string;
  fallbackClassName?: string;
}

/** Shows initials when the guard only has the backend's placeholder picture. */
const GuardAvatar: React.FC<GuardAvatarProps> = ({ name, avatar, className, fallbackClassName }) => {
  const hasPhoto = !!avatar && !avatar.includes("default_avatar");
  return (
    <Avatar className={className}>
      {hasPhoto && <AvatarImage src={/^https?:/.test(avatar) ? avatar : `${getImageUrl()}${avatar}`} alt={name} />}
      <AvatarFallback className={cn("font-bold text-white", fallbackClassName)}>
        {getAvatar(name).slice(0, 2)}
      </AvatarFallback>
    </Avatar>
  );
};

export default GuardAvatar;
