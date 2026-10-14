import UserManagementPage from "@/pages/UserManagement/UserManagementPage";
import CommandCentrePage from "@/pages/CommandCentre/CommandCentrePage";
import AdminModulePlaceholder from "@/Components/Dashboard/AdminModulePlaceholder";
import {
  Shield,
  Building2,
  Users,
  Calendar,
  FileText,
  BarChart3,
} from "lucide-react";
import { WalkieTalkieIcon } from "@/Components/Shared/WalkieTalkieIcon";
import { NavGroup } from "@/Components/Shared/types";

export const adminRoutes: NavGroup[] = [
  {
    title: "OPERATIONS CORE",
    items: [
      {
        title: "Command Centre",
        url: "command-centre",
        icon: Shield,
        badge: "2 Alert",
        badgeVariant: "alert",
        element: <CommandCentrePage />,
      },
      {
        title: "Live Operations & Dispatch",
        url: "live-operations",
        icon: WalkieTalkieIcon,
        badge: "Live",
        badgeVariant: "live",
        element: (
          <AdminModulePlaceholder
            title="Live Operations & Dispatch"
            description="Real-time incident response, patrol dispatching, and field personnel tracking."
          />
        ),
      },
      {
        title: "Sites & Fleet Scope",
        url: "sites-fleet",
        icon: Building2,
        element: (
          <AdminModulePlaceholder
            title="Sites & Fleet Scope"
            description="Manage client facilities, geographic perimeters, and operational patrol vehicle fleet."
          />
        ),
      },
      {
        title: "Guards & Personnel",
        url: "guards-personnel",
        icon: Users,
        element: <UserManagementPage />,
      },
      {
        title: "Rosters & Duty Shifts",
        url: "rosters-shifts",
        icon: Calendar,
        element: (
          <AdminModulePlaceholder
            title="Rosters & Duty Shifts"
            description="Officer scheduling, post allocation, clock-in management, and shift rotation."
          />
        ),
      },
      {
        title: "Security & Vigilance",
        url: "security-vigilance",
        icon: Shield,
        element: (
          <AdminModulePlaceholder
            title="Security & Vigilance"
            description="Threat intelligence, perimeter breaches, critical incident triage, and vigilance logs."
          />
        ),
      },
    ],
  },
  {
    title: "CLIENTS & CONTRACTS",
    items: [
      {
        title: "Clients & Communities",
        url: "clients-communities",
        icon: Building2,
        element: (
          <AdminModulePlaceholder
            title="Clients & Communities"
            description="Residential estates, commercial properties, and corporate client agreements."
          />
        ),
      },
      {
        title: "Contracts & Invoicing",
        url: "contracts-invoicing",
        icon: FileText,
        element: (
          <AdminModulePlaceholder
            title="Contracts & Invoicing"
            description="Service level agreements, recurring billing schedules, and client invoicing."
          />
        ),
      },
    ],
  },
  {
    title: "WORKFORCE & FINANCE",
    items: [
      {
        title: "Payroll & Jamaican Statutory",
        url: "payroll-statutory",
        icon: FileText,
        element: (
          <AdminModulePlaceholder
            title="Payroll & Jamaican Statutory"
            description="Guard compensation, overtime, NIS, NHT, HEART, and SO01 statutory deductions."
          />
        ),
      },
      {
        title: "Operator Finance (P&L)",
        url: "operator-finance",
        icon: BarChart3,
        element: (
          <AdminModulePlaceholder
            title="Operator Finance (P&L)"
            description="Operational margins, guard hour cost analysis, and monthly profit & loss metrics."
          />
        ),
      },
      {
        title: "Reports & Analytics",
        url: "reports-analytics",
        icon: BarChart3,
        element: (
          <AdminModulePlaceholder
            title="Reports & Analytics"
            description="KPI dashboards, incident trend analysis, guard attendance, and client executive reports."
          />
        ),
      },
    ],
  },
  {
    title: "GOVERNANCE & SYSTEM",
    items: [
      {
        title: "System Administration",
        url: "system-administration",
        icon: Shield,
        element: (
          <AdminModulePlaceholder
            title="System Administration"
            description="Admin user permissions, audit logs, system configurations, and security protocols."
          />
        ),
      },
      // Backward compatibility alias
      {
        title: "User Management",
        url: "user-management",
        element: <UserManagementPage />,
      },
    ],
  },
];
