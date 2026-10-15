import { IMeta } from "./common.type";

export interface IPayrollRunSummary {
  periodCode: string;
  periodLabel: string;
  disbursementDate: string;
  fleetScopeLabel: string;
  runStatus: string;
  grossWagesAndEarnings: number;
  employeeDeductions: number;
  netSalaryDisbursed: number;
  employerContributions: number;
  totalEmployerCost: number;
  personalAllowanceThreshold: number;
}

export interface IPayrollLedgerItem {
  _id: string;
  officerName: string;
  trn: string;
  nisStatus: string;
  role: string;
  site: string;
  baseRate: string;
  regHours: number;
  otHours: number;
  grossTaxable: number;
  payeDeduction: number;
  nisDeduction: number;
  nhtDeduction: number;
  netPayJmd: number;
  employerCost: number;
}

export interface IEmployeePayslip {
  companyName: string;
  trn: string;
  jurisdiction: string;
  payPeriod: string;
  disbursementDate: string;
  cycle: string;
  clientCommunity: string;
  employeeName: string;
  employeeId: string;
  role: string;
  trnNumber: string;
  nisNumber: string;
  grossEarnings: {
    basicWage: number;
    overtimePay: number;
    publicHolidayPay: number;
    taxableAllowances: number;
    nonTaxableExpenses: number;
    totalGrossPay: number;
  };
  employeeDeductions: {
    paye: number;
    nis: number;
    nht: number;
    educationTax: number;
    compulsorySavings: number;
    healthInsurance: number;
    totalDeductions: number;
  };
  netTakeHomeSalary: number;
  employerContributions: {
    employerNis: number;
    employerNht: number;
    employerEdTax: number;
    heartNta: number;
    totalEmployerContributions: number;
  };
  ytd: {
    ytdGross: string;
    ytdPaye: string;
    ytdNis: string;
    ytdNht: string;
    ytdEdTax: string;
    ytdNetPay: string;
  };
}

export interface ILeavePolicy {
  title?: string;
  leaveType?: string;
  description: string;
  authority?: string;
  subtext?: string;
  qualifyingRule?: string;
  statutoryAuthority?: string;
}

export interface IProcessedLeaveEntry {
  _id: string;
  officerName: string;
  officerCode?: string;
  badgeNumber?: string;
  leaveType: string;
  durationDays?: number;
  daysCount?: number;
  durationHours?: number;
  hoursCount?: number;
  verificationDetails?: string;
  medicalCertificateNote?: string;
  paymentStatus: string;
  paidAmountJmd: number;
}

export interface ITajRemittanceItem {
  _id: string;
  statutoryHead: string;
  governingLegislation: string;
  employeeDeductions: number | null;
  employerContributions: number | null;
  totalRemittanceJmd?: number;
  totalRemittance?: number;
}

export interface ITaxYearParameters {
  taxYear?: number;
  annualPersonalAllowance?: number;
  annualAllowance?: number;
  monthlyThreshold: number;
  fortnightlyThreshold: number;
  standardPayeRate: number;
  nisEmployeeRate: number;
  nisEmployerRate: number;
  nisWageCeiling: number;
  nhtEmployeeRate: number;
  nhtEmployerRate?: number;
  educationTaxEmployee?: number;
  educationTaxEmployer?: number;
  educationTaxEmployeeRate?: number;
  educationTaxEmployerRate?: number;
  heartNtaEmployerRate?: number;
  normalOvertimeMultiplier: number;
  holidayOvertimeMultiplier?: number;
  publicHolidayMultiplier?: number;
}

export interface IPayrollStatutoryResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    summary: IPayrollRunSummary;
    ledger: IPayrollLedgerItem[];
    leavePolicies: ILeavePolicy[];
    processedLeave: IProcessedLeaveEntry[];
    tajRemittance: ITajRemittanceItem[];
    taxParameters: ITaxYearParameters;
    meta?: IMeta;
  };
}
