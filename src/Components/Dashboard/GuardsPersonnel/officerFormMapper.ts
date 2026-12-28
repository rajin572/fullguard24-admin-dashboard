import { ICreateGuardRequest, IGuard, IUpdateGuardRequest } from "@/types";
import { NO_SITE, OfficerFormValues, OfficerLockedField } from "@/schemas/guardsPersonnel.schema";
import { parseApiDate, toApiDate } from "@/utils/dateFormet";

export const OPERATIONAL_ROLE_OPTIONS = [
  "Senior Armed Response",
  "Gate Controller",
  "Shift Supervisor",
  "Patrol Officer",
  "K9 Handler",
];

export const ARMED_ENDORSEMENT = "Armed Response";
export const ENDORSEMENT_OPTIONS = [ARMED_ENDORSEMENT, "First Aid / CPR", "Patrol Vehicle License"];

export const licenceStatus = (expiresAt: string | null) => {
  if (!expiresAt) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return parseApiDate(expiresAt) < today ? "expired" : "valid";
};

export const officerToForm = (guard?: IGuard): OfficerFormValues => ({
  firstName: guard?.user?.first_name ?? "",
  lastName: guard?.user?.last_name ?? "",
  email: guard?.user?.email ?? "",
  password: "",
  phone: guard?.user?.phone ?? "",
  emergencyContact: guard?.emergency_contact ?? "",
  operationalRole: guard ? (guard.operational_role ?? "") : OPERATIONAL_ROLE_OPTIONS[0],
  psraNumber: guard?.psra_number ?? "",
  psraExpiresAt: guard?.psra_expires_at ? parseApiDate(guard.psra_expires_at) : undefined,
  policeClearance: guard?.police_clearance ?? "",
  baseSalary: guard?.base_salary ?? "",
  deviceId: "",
  deviceModel: "",
  deviceImei: "",
  endorsements: guard?.endorsements ?? [],
  faceImage: undefined,
  siteId: NO_SITE,
  tacticalPost: "",
});

export const savedLockedFields = (guard: IGuard): OfficerLockedField[] => {
  const saved: Record<OfficerLockedField, unknown> = {
    phone: guard.user?.phone,
    psraNumber: guard.psra_number,
    psraExpiresAt: guard.psra_expires_at,
    baseSalary: guard.base_salary,
  };
  return (Object.keys(saved) as OfficerLockedField[]).filter((field) => saved[field]);
};

/** Always sends the whole form: the API clears any field that is left out, except the photo and device. */
export const formToUpdateRequest = (v: OfficerFormValues): IUpdateGuardRequest => ({
  first_name: v.firstName,
  last_name: v.lastName,
  // The API rejects these four as empty strings.
  phone: v.phone || undefined,
  psra_number: v.psraNumber || undefined,
  psra_expires_at: v.psraExpiresAt && toApiDate(v.psraExpiresAt),
  base_salary: v.baseSalary || undefined,
  operational_role: v.operationalRole,
  police_clearance: v.policeClearance,
  emergency_contact: v.emergencyContact,
  endorsements: v.endorsements.length ? v.endorsements : "",
  face_verification_image: v.faceImage,
});

export const formToCreateRequest = (v: OfficerFormValues): ICreateGuardRequest => ({
  ...formToUpdateRequest(v),
  // The backend's `guards.name` column is required.
  name: `${v.firstName} ${v.lastName}`,
  email: v.email,
  password: v.password,
  police_clearance: v.policeClearance || undefined,
  emergency_contact: v.emergencyContact || undefined,
  endorsements: v.endorsements.length ? v.endorsements : undefined,
  assigned_device_model: v.deviceModel || undefined,
  assigned_device_id: v.deviceId || undefined,
  assigned_device_imei: v.deviceImei || undefined,
});
