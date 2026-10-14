import { IMeta } from "./common.type";

export type InvoicePaymentStatus = "PAID" | "ISSUED" | "OVERDUE" | "DRAFT";

export interface IInvoiceBreakdown {
  regularHoursAmount: string;
  holidayHoursAmount: string;
  armedResponsePremium: string;
}

export interface ICommunityInvoiceItem {
  _id: string;
  invoiceId: string;
  communityName: string;
  billingCycle: string;
  billingPeriod: string;
  verifiedHours: number;
  regularRate: string;
  armedRate: string;
  holidayHours: string;
  totalAmountJmd: string;
  totalAmountRaw: number;
  dueDate: string;
  status: InvoicePaymentStatus;
  breakdown?: IInvoiceBreakdown;
  trn?: string;
}

export interface IVerifiedHoursMetrics {
  totalBilledHours: string;
  totalBilledHoursSub: string;
  armedPremiumHours: string;
  armedPremiumHoursSub: string;
  publicHolidayHours: string;
  publicHolidayHoursSub: string;
  accuracyPercentage: string;
}

export interface IRateCardItem {
  _id: string;
  title: string;
  rate: string;
  unit: string;
  description: string;
  rangeRate?: string;
}

export interface IGetCommunityInvoicesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: ICommunityInvoiceItem[];
    meta: IMeta;
  };
}

export interface IGetVerifiedHoursResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IVerifiedHoursMetrics;
}

export interface IGetRateCardsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IRateCardItem[];
    meta: IMeta;
  };
}

export interface IGenerateInvoicePayload {
  clientCommunity: string;
  billingPeriod: string;
  verifiedRegularHours: string;
  unarmedRate: string;
  armedRate: string;
  holidayHours: string;
  invoiceDueDate: string;
}

export interface IAmendRatesPayload {
  unarmedStaticRate: string;
  armedStaticRate: string;
  armedResponseRate: string;
  supervisorRate: string;
}
