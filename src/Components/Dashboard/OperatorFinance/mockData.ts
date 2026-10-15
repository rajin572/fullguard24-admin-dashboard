import {
  IOperatorFinanceKpis,
  IOperatingCostItem,
  ISiteMarginItem,
} from "@/types";

export const DUMMY_OPERATOR_KPIS: IOperatorFinanceKpis = {
  monthlyRevenue: "$14.20M JMD",
  revenueComparison: "+4.8% vs August",
  operatingExpenses: "$9.78M JMD",
  expensesSubtext: "Wages, uniforms, guard vehicles",
  netOperatingMargin: "$4.42M JMD",
  netMarginPercentage: "31.1% Net Margin",
  cashInBank: "$18.45M JMD",
  cashSubtext: "Reconciled to Super Admin",
};

export const DUMMY_OPERATING_COSTS: IOperatingCostItem[] = [
  {
    _id: "cost-1",
    label: "Guard Direct Wages & Costs",
    amountJmd: 6850000,
    formattedAmount: "$6,850,000 JMD (70%)",
    percentage: 70,
    barColor: "bg-emerald-400",
  },
  {
    _id: "cost-2",
    label: "Patrol Vehicles, Fuel & Maintenance",
    amountJmd: 920000,
    formattedAmount: "$920,000 JMD (9.4%)",
    percentage: 9.4,
    barColor: "bg-cyan-400",
  },
  {
    _id: "cost-3",
    label: "Uniforms, Tactical Gear & Handheld Radios",
    amountJmd: 380000,
    formattedAmount: "$380,000 JMD (3.8%)",
    percentage: 3.8,
    barColor: "bg-teal-400",
  },
  {
    _id: "cost-4",
    label: "PSRA Licensing, Insurance & Statutory Levies",
    amountJmd: 240000,
    formattedAmount: "$240,000 JMD (2.5%)",
    percentage: 2.5,
    barColor: "bg-cyan-500",
  },
];

export const DUMMY_SITE_MARGINS: ISiteMarginItem[] = [
  {
    _id: "site-1",
    siteName: "Phoenix Park Village 2",
    revenue: "$4.25M",
    cost: "$2.85M",
    grossMargin: 32.9,
  },
  {
    _id: "site-2",
    siteName: "Ocean Ridge Heights",
    revenue: "$4.25M",
    cost: "$2.85M",
    grossMargin: 32.6,
  },
  {
    _id: "site-3",
    siteName: "St. Catherine Palms",
    revenue: "$4.25M",
    cost: "$2.85M",
    grossMargin: 30.5,
  },
  {
    _id: "site-4",
    siteName: "Portmore Palms",
    revenue: "$4.25M",
    cost: "$2.85M",
    grossMargin: 25.8,
  },
];

