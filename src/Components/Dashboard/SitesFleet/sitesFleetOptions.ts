export const COMMUNITY_CLASSIFICATION_OPTIONS = [
  "Gated Residential Estate",
  "Condominium / Apartment Complex",
  "Mixed-Use Development",
  "Commercial / Business Park",
  "Resort & Villa Enclave",
];

export const JAMAICA_PARISH_OPTIONS = [
  "Kingston",
  "St. Andrew",
  "St. Catherine",
  "Clarendon",
  "Manchester",
  "St. Elizabeth",
  "Westmoreland",
  "Hanover",
  "St. James",
  "Trelawny",
  "St. Ann",
  "St. Mary",
  "Portland",
  "St. Thomas",
];

// Static until the backend has a subscription plan API.
export const SUBSCRIPTION_TIER_OPTIONS = [
  { value: "Sentinel Tier", title: "Gate Security & Visitor Engine", price: "$1.85M JMD/MO" },
  { value: "Fortress Tier", title: "Complete Estate Operations", price: "$3.25M JMD/MO" },
  { value: "Sovereign Tier", title: "Enterprise Community Governance", price: "$4.85M JMD/MO" },
];

export const POST_ARMING_OPTIONS = [
  "Armed Tactical (PSRA Firearm)",
  "Unarmed Patrol (Baton & Restraint)",
  "Mixed Armed / Unarmed Posts",
];

export const GUARD_DESIGNATION_OPTIONS = [
  "Head of Security",
  "Shift Supervisor",
  "Senior Armed Response",
  "Gate Controller",
  "Patrol Officer",
];

/** `value` is the number of minutes the API expects in `anti_sleep_time`. */
export const ANTI_SLEEP_TIME_OPTIONS = [
  { value: "15", label: "Every 15 Mins (High Security)" },
  { value: "20", label: "Every 20 Mins (Enhanced Security)" },
  { value: "25", label: "Every 25 Mins (Standard Security)" },
  { value: "40", label: "Every 40 Mins (Low Risk)" },
];

export const antiSleepLabel = (minutes: string | null) =>
  minutes
    ? (ANTI_SLEEP_TIME_OPTIONS.find((o) => o.value === minutes)?.label ?? `Every ${minutes} Mins`)
    : "";
