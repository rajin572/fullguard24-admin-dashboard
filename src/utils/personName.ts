import { IGuard } from "@/types";

export const personName = (person?: { first_name: string; last_name: string } | null) =>
  [person?.first_name, person?.last_name].filter(Boolean).join(" ");

export const guardName = (guard: IGuard) => personName(guard.user) || guard.name || `Guard #${guard.id}`;
