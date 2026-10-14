import UserManagementPage from "@/pages/UserManagement/UserManagementPage";
import { Users } from "lucide-react";
import { NavGroup } from "@/Components/Shared/types";

export const adminRoutes: NavGroup[] = [
  {
    title: "NAVIGATION MODULES",
    items: [
      {
        title: "User Management",
        url: "user-management",
        icon: Users,
        showChevron: false,
        element: <UserManagementPage />,
      },
    ],
  },
];
