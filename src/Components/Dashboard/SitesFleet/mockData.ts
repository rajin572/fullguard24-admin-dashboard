import {
  ISiteItem,
  ISiteDetail,
  ISiteOfficerDetail,
  ITranscriptRecord,
  ISubscriptionTierOption,
} from "@/types";

// =====================================================================
// Sites list
// =====================================================================
export const DUMMY_SITES_FLEET: ISiteItem[] = [
  {
    _id: "site-1",
    name: "Phoenix Park Village 2",
    address: "Phoenix Park Blvd, Bernard Lodge, St. Catherine, Jamaica",
    tier: "SOVEREIGN",
    guardsActive: 14,
    guardsRequired: 14,
    gatesCount: 3,
    slaScore: "99.4%",
    openIncidentsCount: 2,
    headOfSecurity: "Captain Horatio Vance",
    contractStatus: "ACTIVE",
  },
  {
    _id: "site-2",
    name: "St. Catherine Palms Estate",
    address: "Palms Way, Spanish Town Bypass, St. Catherine",
    tier: "FORTRESS",
    guardsActive: 10,
    guardsRequired: 10,
    gatesCount: 2,
    slaScore: "98.1%",
    openIncidentsCount: 1,
    headOfSecurity: "Lt. Marlene Sterling",
    contractStatus: "ACTIVE",
  },
  {
    _id: "site-3",
    name: "Portmore Palms Gated Enclave",
    address: "17 Egeron Parkway & Palms Blvd, Portmore",
    tier: "FORTRESS",
    guardsActive: 8,
    guardsRequired: 8,
    gatesCount: 2,
    slaScore: "97.8%",
    openIncidentsCount: 0,
    headOfSecurity: "Captain Anthony Bailey",
    contractStatus: "ACTIVE",
  },
  {
    _id: "site-4",
    name: "Ocean Ridge Heights Estate",
    address: "Discovery Bay Coast Road, St. Ann, Jamaica",
    tier: "SOVEREIGN",
    guardsActive: 10,
    guardsRequired: 12,
    gatesCount: 3,
    slaScore: "99.1%",
    openIncidentsCount: 0,
    headOfSecurity: "Major Trevor Rochester",
    contractStatus: "ACTIVE",
  },
];

// =====================================================================
// Site detail (drill-down)
// =====================================================================
const PHOENIX_PARK_DETAIL: ISiteDetail = {
  _id: "site-1",
  name: "Phoenix Park Village 2",
  address: "Phoenix Park Blvd, Bernard Lodge, St. Catherine, Jamaica",
  tier: "SOVEREIGN",
  contractStatus: "ACTIVE",
  onDutyGuards: "14 / 14",
  guardShiftRotation: "3-shift rotation",
  contractSlaScore: "99.4%",
  slaTarget: "Target >98.0%",
  openIncidents24h: 2,
  incidentsInvestigation: "1 under investigation",
  contractTerm: "2025 - 2027",
  contractBilling: "Monthly Retainer",
  communityAdmin: "Jhon Doe",
  headOfSecurity: "Captain Horatio Vance",
  operationsSupervisor: "Sgt. Dave Campbell",
  geofenceRadius: "850 meters",
  contractScopeDeployments: ["Armed Perimeter", "Triple Gate", "Edge AI Vigilance", "VIP Escort"],
  guards: [
    {
      _id: "g-1",
      officerId: "off-1",
      badgeNumber: "FG-1048",
      name: "Officer Jerome Sterling",
      initials: "JS",
      designation: "Senior Armed Response",
      assignedPost: "Mobile Armed Patrol Alpha",
      onDuty: true,
    },
    {
      _id: "g-2",
      officerId: "off-2",
      badgeNumber: "FG-1052",
      name: "Officer Dave Campbell",
      initials: "DC",
      designation: "Gate Controller",
      assignedPost: "Main Gate 1 (Bravo)",
      onDuty: true,
    },
    {
      _id: "g-3",
      officerId: "off-3",
      badgeNumber: "FG-1065",
      name: "Officer Beverley Taylor",
      initials: "BT",
      designation: "Shift Supervisor",
      assignedPost: "Operations Command Kiosk",
      onDuty: true,
    },
    {
      _id: "g-4",
      officerId: "off-4",
      badgeNumber: "FG-1077",
      name: "Officer Christopher Powell",
      initials: "CP",
      designation: "Patrol Officer",
      assignedPost: "West Perimeter Tour Sector",
      onDuty: true,
    },
  ],
  qualificationSummary: {
    psraLicensingRate: "100%",
    psraLicensingDesc: "4 of 4 Valid",
    armedLevel4: "2 / 4",
    armedLevel4Desc: "Ministry Certified Weapons",
    firstAidRate: "100%",
    firstAidDesc: "St. John Ambulance Jamaica",
    tacticalInductionRate: "100%",
    tacticalInductionDesc: "≤2m Geofence Certified",
  },
  qualifications: [
    {
      _id: "q-1",
      officerId: "off-1",
      badgeNumber: "FG-1048",
      name: "Officer Jerome Sterling",
      initials: "JS",
      assignedPost: "Mobile Armed Patrol Alpha",
      psraNumber: "PSRA-JM-2024-8841",
      psraExpiry: "2027-04-30",
      psraStatusText: "Valid (2027-04-30)",
      armedStatus: "ARMED L4",
      firstAidCertified: true,
      verifiedSkills: ["First Aid CPR", "Armed Response Level 4"],
    },
    {
      _id: "q-2",
      officerId: "off-2",
      badgeNumber: "FG-1052",
      name: "Officer Dave Campbell",
      initials: "DC",
      assignedPost: "Main Gate 1 (Bravo)",
      psraNumber: "PSRA-JM-2023-7412",
      psraExpiry: "2027-04-30",
      psraStatusText: "Valid (2027-04-30)",
      armedStatus: "Unarmed",
      firstAidCertified: true,
      verifiedSkills: ["First Aid CPR", "Armed Response Level 4"],
    },
    {
      _id: "q-3",
      officerId: "off-3",
      badgeNumber: "FG-1065",
      name: "Officer Beverley Taylor",
      initials: "BT",
      assignedPost: "Operations Command Kiosk",
      psraNumber: "PSRA-JM-2022-5509",
      psraExpiry: "2027-04-30",
      psraStatusText: "Valid (2027-04-30)",
      armedStatus: "ARMED L4",
      firstAidCertified: true,
      verifiedSkills: ["First Aid CPR", "Armed Response Level 4"],
    },
    {
      _id: "q-4",
      officerId: "off-4",
      badgeNumber: "FG-1077",
      name: "Officer Christopher Powell",
      initials: "CP",
      assignedPost: "West Perimeter Tour Sector",
      psraNumber: "PSRA-JM-2024-9102",
      psraExpiry: "2027-04-30",
      psraStatusText: "Valid (2027-04-30)",
      armedStatus: "Unarmed",
      firstAidCertified: true,
      verifiedSkills: ["First Aid CPR", "Armed Response Level 4"],
    },
  ],
  incidentSummary: {
    recorded: 2,
    underInvestigation: 2,
    avgResponseSla: "1m 48s",
    policeDispatcherLogged: "1 Logged",
  },
  incidents: [
    {
      _id: "inc-1",
      incidentCode: "INC-2026-049",
      category: "Security",
      severity: "CRITICAL",
      reportedBy: "Officer Dave Campbell (Gate 2)",
      timestamp: "2026-10-03 02:35 AM",
      narrative:
        "Driver of heavy flatbed truck attempted gate ramming after being refused entry due to lack of resident QR pass or contractor authorization. Duress alarm engaged.",
      audioTelemetry:
        '[02:35:10] Driver: "Open di gate now mon!" [02:35:12] Guard: "Sir, you need a resident verification code or dispatch clearance." [Duress pedal audio signal active]',
      evidence: [{ _id: "ev-1", label: "TRUCK" }],
      assignedUnit: "Capt. Horatio Vance & Shift Sup. B. Taylor",
      location: "Commercial Entry Gate 2 Bravo",
      status: "UNDER INVESTIGATION",
      slaRemaining: "18m SLA remaining",
    },
    {
      _id: "inc-2",
      incidentCode: "INC-2026-048",
      category: "Suspicious Activity",
      severity: "HIGH",
      reportedBy: "Resident App (Lot 204)",
      timestamp: "2026-10-03 02:41 AM",
      narrative: "Active Resident SOS triggered. Prowler sighted at rear patio perimeter fence.",
      evidence: [{ _id: "ev-2", label: "CCTV" }],
      assignedUnit: "Officer Jerome Sterling (Armed Patrol Alpha)",
      location: "Poinciana Loop (Lot 204)",
      status: "UNDER INVESTIGATION",
      slaRemaining: "5m SLA remaining",
    },
  ],
  standingOrders: {
    version: "v4.2",
    psraActCompliant: "Section 12 Standards Enforced",
    signOffRate: "100%",
    signOffRateDesc: "14 of 14 guards acknowledged",
    commandApprover: "Captain Horatio Vance",
    directives: [
      {
        _id: "dir-1",
        directiveNumber: 1,
        title: "Precision Presence & Geo-fence Protocols (≤2m)",
        enforcement: "Digitally Enforced",
        content:
          "Officers at this site are strictly required to verify shift clock-in within 2 metres of the designated post terminal using NFC post token or encrypted BLE beacon. Post roaming must remain strictly within the defined 800-metre geofence boundary.",
      },
      {
        _id: "dir-2",
        directiveNumber: 2,
        title: "Gatehouse Access Control & Visitor Verification",
        enforcement: "Digitally Enforced",
        content:
          "All arriving visitor vehicles and contractors must produce a valid 6-digit PIN or digital QR pass generated via the Resident App. Under no circumstance may the gate barrier be manually overridden for unregistered visitors without direct audio verification from the host lot or Property Management.",
      },
      {
        _id: "dir-3",
        directiveNumber: 3,
        title: "Night Watch Vigilance & Anti-Sleep Liveness Directives",
        enforcement: "Digitally Enforced",
        content:
          "Between 19:00 and 06:00, handheld terminals will issue micro-touch alertness challenges at randomized 20 to 30-minute intervals. If unanswered within 30 seconds, a secondary audio-biometric prompt will sound.",
      },
      {
        _id: "dir-4",
        directiveNumber: 4,
        title: "Lethal Force & Firearm Regulations (PSRA & Jamaican Law)",
        enforcement: "Digitally Enforced",
        content:
          "Armed personnel must strictly adhere to the Private Security Regulation Authority (PSRA) Act and Jamaican Common Law governing proportional defense of life.",
      },
    ],
    auditLogs: [
      {
        _id: "aud-1",
        guardName: "Officer Jerome Sterling",
        postLocation: "Mobile Armed Patrol Alpha",
        versionSigned: "v4.2",
        timestamp: "Today at 06:45 AM",
        verification: "VERIFIED (NFC)",
      },
      {
        _id: "aud-2",
        guardName: "Officer Dave Campbell",
        postLocation: "Main Gate 1 (Bravo)",
        versionSigned: "v4.2",
        timestamp: "Today at 06:45 AM",
        verification: "VERIFIED (NFC)",
      },
      {
        _id: "aud-3",
        guardName: "Officer Beverley Taylor",
        postLocation: "Operations Command Kiosk",
        versionSigned: "v4.2",
        timestamp: "Today at 06:45 AM",
        verification: "VERIFIED (NFC)",
      },
      {
        _id: "aud-4",
        guardName: "Officer Christopher Powell",
        postLocation: "West Perimeter Tour Sector",
        versionSigned: "v4.2",
        timestamp: "Today at 06:45 AM",
        verification: "VERIFIED (NFC)",
      },
    ],
  },
  contract: {
    agreementTitle: "FullGuard Protection Limited Master Service Agreement",
    contractStart: "2025-01-01",
    contractExpiry: "2027-12-31",
    regularHourlyRate: "$720 JMD / hr",
    armedResponseRate: "$980 JMD / hr",
    holidayMultiplier: "2.0x",
    supervisorPremium: "+$75 JMD / hr",
  },
};

/** Builds a design-only detail record for any list row (until the detail API exists). */
export const buildSiteDetail = (site: ISiteItem): ISiteDetail => ({
  ...PHOENIX_PARK_DETAIL,
  _id: site._id,
  name: site.name,
  address: site.address,
  tier: site.tier,
  contractStatus: site.contractStatus,
  onDutyGuards: `${site.guardsActive} / ${site.guardsRequired}`,
  contractSlaScore: site.slaScore,
  openIncidents24h: site.openIncidentsCount,
  headOfSecurity: site.headOfSecurity,
});

export const DUMMY_SITE_DETAILS: Record<string, ISiteDetail> = DUMMY_SITES_FLEET.reduce(
  (acc, site) => {
    acc[site._id] = site._id === "site-1" ? PHOENIX_PARK_DETAIL : buildSiteDetail(site);
    return acc;
  },
  {} as Record<string, ISiteDetail>
);

// =====================================================================
// Officer detail
// =====================================================================
const JEROME_STERLING: ISiteOfficerDetail = {
  _id: "off-1",
  officerId: "FG-1048",
  name: "Officer Jerome Sterling",
  initials: "JS",
  badge: "FG-1048",
  role: "Senior Armed Response",
  site: "Phoenix Park Village 2",
  phone: "+1 (876) 555-0192",
  psraNumber: "PSRA-JM-2024-8841",
  psraActiveUntil: "Active until 2027-04-30",
  policeRecordClearance: "JCF Clean Record",
  policeRecordValidUntil: "Valid until 2027-01-15",
  shiftAssignment: "Night (18:00 - 06:00)",
  tacticalPost: "Mobile Armed Patrol Alpha",
  verifiedCompetencies: [
    "First Aid CPR",
    "Armed Response Level 4",
    "Defensive Tactical Driving",
    "Baton & Restraint",
  ],
  credentials: [
    {
      _id: "c-1",
      title: "PSRA LICENSE",
      tag: "VALID",
      primaryValue: "PSRA-JM-2024-8841",
      details: [
        { label: "Expires", value: "2027-04-30" },
        { label: "Classification", value: "Class A Armed Guard", highlight: true },
      ],
    },
    {
      _id: "c-2",
      title: "POLICE RECORD",
      tag: "CLEARED",
      primaryValue: "JCF Criminal Registry",
      details: [
        { label: "Valid Until", value: "2027-01-15" },
        { label: "Verification", value: "Fingerprint Verified", highlight: true },
      ],
    },
    {
      _id: "c-3",
      title: "SITE INDUCTION",
      tag: "INDUCTED",
      primaryValue: "Phoenix Park Village 2",
      details: [
        { label: "Geofence Check", value: "Certified (≤2m)", highlight: true },
        { label: "Standing Orders", value: "v4.2 Signed" },
      ],
    },
  ],
  badges: [
    { _id: "b-1", title: "First Aid CPR", status: "ACTIVE", level: "Professional", assessor: "FullGuard Command" },
    { _id: "b-2", title: "Armed Response Level 4", status: "ACTIVE", level: "Professional", assessor: "FullGuard Command" },
    { _id: "b-3", title: "Defensive Tactical Driving", status: "ACTIVE", level: "Professional", assessor: "FullGuard Command" },
    { _id: "b-4", title: "Baton & Restraint", status: "ACTIVE", level: "Professional", assessor: "FullGuard Command" },
  ],
  endorsements: [
    { label: "First Aid CPR", value: "Certified" },
    { label: "Armed Response", value: "Authorized Firearm" },
    { label: "Driving Endorsement", value: "Commercial Valid" },
  ],
  handheldDevice: {
    title: "FullGuard Issued Handheld Terminal",
    model: "Samsung Galaxy XCover 6 Pro",
    assetId: "FG-DEV-09",
    imei: "354892019482711",
    battery: "88% (Healthy)",
    heartbeat: "10 seconds ago",
  },
  performance: {
    patrolScore: "99%",
    patrolScoreDesc: "Zero missed checkpoints in last 14 shifts",
    vigilanceScore: "100%",
    vigilanceScoreDesc: "Average prompt acknowledgement: 5.4 seconds",
  },
};

/** Design-only officer records derived from the guard roster. */
export const DUMMY_OFFICER_DETAILS: Record<string, ISiteOfficerDetail> =
  PHOENIX_PARK_DETAIL.guards.reduce((acc, guard) => {
    acc[guard.officerId] =
      guard.officerId === "off-1"
        ? JEROME_STERLING
        : {
            ...JEROME_STERLING,
            _id: guard.officerId,
            officerId: guard.badgeNumber,
            badge: guard.badgeNumber,
            name: guard.name,
            initials: guard.initials,
            role: guard.designation,
            tacticalPost: guard.assignedPost,
          };
    return acc;
  }, {} as Record<string, ISiteOfficerDetail>);

// =====================================================================
// Transcript
// =====================================================================
export const DUMMY_OFFICER_TRANSCRIPT: ITranscriptRecord = {
  transcriptNumber: "TRN-FG-1048-2026",
  officerName: "Officer Jerome Sterling",
  employeeId: "FG-1048",
  psraLicense: "PSRA-JM-2024-8841",
  licenseStatus: "VALID (EXP. 2027-04-30)",
  modules: [
    { _id: "m-1", name: "First Aid CPR", score: "Score: 98.4%", status: "PASSED" },
    { _id: "m-2", name: "Armed Response Level 4", score: "Score: 98.4%", status: "PASSED" },
    { _id: "m-3", name: "Defensive Tactical Driving", score: "Score: 98.4%", status: "PASSED" },
    { _id: "m-4", name: "Baton & Restraint", score: "Score: 98.4%", status: "PASSED" },
    { _id: "m-5", name: "FullGuard NFC & Telemetry Gatehouse Induction", score: "Score: 100%", status: "PASSED" },
    { _id: "m-6", name: "Anti-Sleep Micro-Liveness Reflex Protocol", score: "Avg RT: 5.4s", status: "CERTIFIED" },
  ],
  trainingDirector: "Capt. R. Campbell (Superintendent of Training)",
  verificationHash: "SHA256: 7f8a...c09b",
  complianceFooter: "Official FullGuard Protection Limited Compliance Document",
};

// =====================================================================
// Filter + Add Community wizard options
// =====================================================================
export const TIER_FILTER_OPTIONS = [
  { value: "all", label: "All Tiers" },
  { value: "SENTINEL", label: "Sentinel" },
  { value: "FORTRESS", label: "Fortress" },
  { value: "SOVEREIGN", label: "Sovereign" },
];

export const STATUS_FILTER_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "ACTIVE", label: "Active" },
  { value: "PENDING", label: "Pending" },
  { value: "EXPIRED", label: "Expired" },
];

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

export const DEPLOYMENT_FEATURE_OPTIONS = [
  "Armed Perimeter",
  "Dual Gate",
  "Triple Gate",
  "NFC Patrol Matrix",
  "QR FastGate",
  "Solar Perimeter",
  "VIP Escort",
  "Visitor Watchlist",
];

export const SUBSCRIPTION_TIER_OPTIONS: ISubscriptionTierOption[] = [
  { value: "SENTINEL", badge: "Sentinel Tier", title: "Gate Security & Visitor Engine", price: "$1.85M JMD/MO" },
  { value: "FORTRESS", badge: "Fortress Tier", title: "Complete Estate Operations", price: "$3.25M JMD/MO" },
  { value: "SOVEREIGN", badge: "Sovereign Tier", title: "Enterprise Community Governance", price: "$4.85M JMD/MO" },
];

export const HEAD_OF_SECURITY_OPTIONS = [
  "Captain Anthony Bailey",
  "Captain Horatio Vance",
  "Lt. Marlene Sterling",
  "Major Trevor Rochester",
];

export const FIELD_SUPERVISOR_OPTIONS = [
  "Sgt. Jhon Doe",
  "Sgt. Dave Campbell",
  "Sgt. Beverley Taylor",
];

export const POST_ARMING_OPTIONS = [
  "Armed Tactical (PSRA Firearm)",
  "Unarmed Patrol (Baton & Restraint)",
  "Mixed Armed / Unarmed Posts",
];

export const ANTI_SLEEP_RATE_OPTIONS = [
  "Every 15 Mins (High Security)",
  "Every 25 Mins (Standard Security)",
  "Every 40 Mins (Low Risk)",
];

export const SITE_OFFICER_OPTIONS = PHOENIX_PARK_DETAIL.guards.map((g) => ({
  value: g.officerId,
  label: `${g.name} (${g.badgeNumber})`,
}));
