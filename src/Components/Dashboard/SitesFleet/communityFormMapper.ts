import dayjs from "dayjs";
import { ICommunityDetail, ICommunityRequest, ICreateCommunityRequest } from "@/types";
import { CommunityFormValues } from "@/schemas/sitesFleet.schema";
import { parseApiDate, toApiDate } from "@/utils/dateFormet";

export const boundaryToPoints = (boundary: ICommunityDetail["boundary_polygon"]) =>
  (boundary ?? []).map((p) => ({ lat: Number(p.lat), lng: Number(p.lng) }));

export const emptyCommunityForm = (): CommunityFormValues => ({
  communityName: "",
  legalEntityName: "",
  classification: "Gated Residential Estate",
  parish: "",
  city: "",
  streetAddress: "",
  officialEmail: "",
  officePhone: "",
  phases: [],
  totalLots: "",
  activeGatehouses: [],
  boundary: [],
  adminFirstName: "",
  adminLastName: "",
  adminEmail: "",
  adminPhone: "",
  adminPassword: "",
  tier: "Sentinel Tier",
  contractStart: dayjs().startOf("day").toDate(),
  contractEnd: dayjs().startOf("day").add(1, "year").toDate(),
  guards: [{ guardId: "", designation: "", assignedGate: "" }],
  minimumPostArming: "Armed Tactical (PSRA Firearm)",
  antiSleepTime: "25",
});

export const communityToForm = (community: ICommunityDetail): CommunityFormValues => {
  const empty = emptyCommunityForm();
  return {
    ...empty,
    communityName: community.name,
    legalEntityName: community.legal_entity_name ?? "",
    classification: community.classification_type ?? "",
    parish: community.parish ?? "",
    city: community.city ?? "",
    streetAddress: community.street_address ?? "",
    officialEmail: community.official_email ?? "",
    officePhone: community.office_phone ?? "",
    phases: community.phases ?? [],
    totalLots: community.total_lots != null ? String(community.total_lots) : "",
    activeGatehouses: community.active_gatehouses ?? [],
    boundary: boundaryToPoints(community.boundary_polygon),
    adminFirstName: community.user?.first_name ?? "",
    adminLastName: community.user?.last_name ?? "",
    adminEmail: community.user?.email ?? "",
    adminPhone: community.user?.phone ?? "",
    tier: community.subscription_tier ?? "",
    contractStart: community.contract_start ? parseApiDate(community.contract_start) : empty.contractStart,
    contractEnd: community.contract_end ? parseApiDate(community.contract_end) : empty.contractEnd,
    guards: [],
    minimumPostArming: community.minimum_guard_arming ?? "",
    antiSleepTime: community.anti_sleep_time ?? "",
  };
};

export const formToCommunityRequest = (v: CommunityFormValues): ICommunityRequest => ({
  admin_first_name: v.adminFirstName,
  admin_last_name: v.adminLastName,
  admin_phone: v.adminPhone,
  community_name: v.communityName,
  legal_entity_name: v.legalEntityName,
  classification_type: v.classification,
  parish: v.parish,
  city: v.city,
  street_address: v.streetAddress,
  official_email: v.officialEmail,
  office_phone: v.officePhone,
  phases: v.phases,
  total_lots: v.totalLots,
  active_gatehouses: v.activeGatehouses,
  subscription_tier: v.tier,
  contract_start: toApiDate(v.contractStart),
  contract_end: toApiDate(v.contractEnd),
  anti_sleep_time: v.antiSleepTime,
  minimum_guard_arming: v.minimumPostArming,
  boundary_polygon: v.boundary.map((p) => ({ lat: p.lat.toFixed(6), lng: p.lng.toFixed(6) })),
});

export const formToCreateRequest = (v: CommunityFormValues): ICreateCommunityRequest => ({
  admin_email: v.adminEmail,
  admin_password: v.adminPassword,
  ...formToCommunityRequest(v),
});
