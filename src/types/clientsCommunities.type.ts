import { IMeta } from "./common.type";

export type ClientSubscriptionTier = "SOVEREIGN" | "FORTRESS" | "STANDARD VANGUARD";

export type ClientAccountStanding = "Good Standing" | "Current" | "Delinquent" | "Suspended";

export interface IExecutiveContact {
  _id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
}

export interface IOtherContractItem {
  _id: string;
  contractNumber: string;
  title: string;
  category: string;
  status: "Active" | "Pending" | "Expired" | "Under Review";
  monthlyRetainerJmd: number;
  billingCycle: "Monthly" | "Quarterly" | "Annual" | "Per Deployment";
  startDate: string;
  endDate: string;
  signatoryName: string;
  signatoryRole: string;
  scopeDescription: string;
  signedDocumentUrl?: string;
  createdAt: string;
}

export interface IClientCommunityItem {
  _id: string;
  communityName: string;
  legalEntity: string;
  subscriptionTier: ClientSubscriptionTier;
  activeGuards: number;
  monthlyBillingJmd: string;
  monthlyRetainerRaw: number;
  slaCompliance: string;
  slaComplianceRaw: number;
  accountStanding: ClientAccountStanding;
  contacts: IExecutiveContact[];
  serviceScope: string[];
  otherContracts?: IOtherContractItem[];
  contractStartDate?: string;
  contractEndDate?: string;
}

export interface IGetClientsCommunitiesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IClientCommunityItem[];
    meta: IMeta;
    activeAccounts: number;
  };
}

export interface IGetClientDetailResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IClientCommunityItem;
}

export interface IOnboardClientPayload {
  communityName: string;
  legalEntity: string;
  subscriptionTier: string;
  monthlyContractRetainer: string;
  guardsAllocated: string;
  targetSlaCovenant: string;
  contactName: string;
  contactRole: string;
  contactPhone: string;
  contactEmail: string;
}

export interface IAmendTermsPayload {
  subscriptionTier: string;
  monthlyContractRetainer: string;
  guardsAllocated: string;
  targetSlaCovenant: string;
}

export interface ICreateOtherContractPayload {
  communityId: string;
  contractTitle: string;
  category: string;
  contractNumber: string;
  monthlyRetainerJmd: string;
  billingCycle: string;
  startDate: string;
  endDate: string;
  signatoryName: string;
  signatoryRole: string;
  scopeDescription: string;
}
