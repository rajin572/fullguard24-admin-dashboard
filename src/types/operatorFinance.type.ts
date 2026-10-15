import { IMeta } from "./common.type";

export interface IOperatorFinanceKpis {
  monthlyRevenue: string;
  revenueComparison: string;
  operatingExpenses: string;
  expensesSubtext: string;
  netOperatingMargin: string;
  netMarginPercentage: string;
  cashInBank: string;
  cashSubtext: string;
}

export interface IOperatingCostItem {
  _id: string;
  label: string;
  amountJmd: number;
  formattedAmount: string;
  percentage: number;
  barColor: string;
}

export interface ISiteMarginItem {
  _id: string;
  siteName: string;
  revenue: string;
  cost: string;
  grossMargin: number;
}

export interface IOperatingExpenseEntry {
  _id?: string;
  expenseCategory: string;
  amountJmd: number;
  invoiceReceiptRef: string;
  vendorPayee: string;
  chargeableSite: string;
  timestamp?: string;
}

export interface IOperatorFinanceResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    kpis: IOperatorFinanceKpis;
    operatingCosts: IOperatingCostItem[];
    siteMargins: ISiteMarginItem[];
    recentExpenses?: IOperatingExpenseEntry[];
    meta?: IMeta;
  };
}

