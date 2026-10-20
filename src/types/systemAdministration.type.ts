import { IMeta } from "./common.type";

export type OperatorRole =
  | "SUPER ADMIN"
  | "DIRECTOR"
  | "OPERATIONS MANAGER"
  | "HEAD OF SECURITY"
  | "DISPATCHER"
  | "ACCOUNTANT"
  | "ADMIN STAFF";

export type OperatorStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED";

export interface IOperatorAccount {
  _id: string;
  name: string;
  email: string;
  role: OperatorRole;
  scope: string;
  assignedSites: string;
  mfaStatus: string;
  lastLogin: string;
  status: OperatorStatus;
  phone?: string;
  createdAt?: string;
}

export interface ISystemTaxParameters {
  _id: string;
  year: number;
  annualThresholdJmd: number;
  annualThresholdFormatted: string;
  thresholdSubtext: string;
  payeStandardRate: string;
  payeHigherBracketSubtext: string;
  nisStatutoryRate: string;
  nisCeilingSubtext: string;
  lastAmendedBy?: string;
  gazettedOrderRef?: string;
  updatedAt?: string;
}

export interface IGetOperatorAccountsArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  role?: string;
  status?: string;
}

export interface IGetOperatorAccountsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IOperatorAccount[];
    meta: IMeta;
    totalAuthorized: number;
  };
}

export interface IGetTaxYearParametersResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ISystemTaxParameters;
}

export interface IInviteOperatorPayload {
  fullName: string;
  corporateEmail: string;
  operatorRole: string;
  accessScope: string;
  assignedSite: string;
}

export interface IAmendTaxThresholdPayload {
  annualPersonalAllowance: string;
  gazettedOrderJustification: string;
}

