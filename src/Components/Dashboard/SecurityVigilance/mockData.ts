import {
  ISecurityIncidentItem,
  IVigilanceKpis,
  IVigilanceLogItem,
  IPatrolTourItem,
  IStandingOrderItem,
} from "@/types";

export const DUMMY_INCIDENTS: ISecurityIncidentItem[] = [
  {
    _id: "inc-1",
    incidentId: "INC-2026-049",
    category: "Security",
    site: "Phoenix Park Village 2",
    location: "Commercial Entry Gate 2 Bravo",
    severity: "CRITICAL",
    reportedBy: "Officer Dave Campbell (Gate 2)",
    reportedTime: "2026-10-03 02:35 AM",
    assignedUnits: "Capt. Horatio Vance & Shift Sup. B. Taylor",
    slaStatus: "18m SLA left",
    status: "UNDER INVESTIGATION",
    narrative:
      "Driver of heavy flatbed truck attempted gate ramming after being refused entry due to lack of resident QR pass or contractor authorization. Duress alarm engaged.",
    telemetryTranscript:
      '[02:35:10] Driver: "Open di gate now mon!" [02:35:12] Guard: "Sir, you need a resident verification code or dispatch clearance." [Duress pedal audio signal active]',
    evidencePhotoUrl:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "inc-2",
    incidentId: "INC-2026-048",
    category: "Suspicious Activity",
    site: "Phoenix Park Village 2",
    location: "Poinciana Loop (Lot 204)",
    severity: "HIGH",
    reportedBy: "Resident App (Lot 204)",
    reportedTime: "2026-10-03 02:35 AM",
    assignedUnits: "Officer Jerome Sterling (Armed Patrol Alpha)",
    slaStatus: "5m SLA left",
    status: "UNDER INVESTIGATION",
    narrative:
      "Unidentified individual spotted checking vehicle door handles along Poinciana Loop. Resident alerted patrol through panic button on mobile application.",
    telemetryTranscript:
      "[02:35:05] Automated dispatch beacon: GPS coordinates lat 17.9821, lon -76.9452. Guard acknowledged in 12s.",
  },
  {
    _id: "inc-3",
    incidentId: "INC-2026-045",
    category: "Property Damage",
    site: "St. Catherine Palms Estate",
    location: "North-East Perimeter Fence Section 4",
    severity: "MEDIUM",
    reportedBy: "Officer Rohan Blake (K9 Handler)",
    reportedTime: "2026-10-03 02:35 AM",
    assignedUnits: "Officer Rohan Blake",
    slaStatus: "Resolved",
    status: "RESOLVED",
    narrative:
      "Cut wire detected during regular perimeter sweep. Wire cutters and work gloves recovered nearby. Perimeter reinforced and sensor line restored.",
    telemetryTranscript:
      "[02:35:00] K9 unit acoustic alert verified. Perimeter fence repair logged by patrol supervisor.",
  },
];

export const DUMMY_VIGILANCE_KPIS: IVigilanceKpis = {
  totalPrompts: "118 Challenges",
  totalPromptsSub: "Randomized 60mins intervals",
  acknowledgedPassed: "116 (98.3%)",
  acknowledgedPassedSub: "Within 30s threshold",
  failedUnconfirmed: "2 Prompts",
  failedUnconfirmedSub: "Voice check completed",
  disciplinaryCases: "0 Cases",
  disciplinaryCasesSub: "Zero repeat sleep violations",
};

export const DUMMY_VIGILANCE_LOGS: IVigilanceLogItem[] = [
  {
    _id: "vig-1",
    challengeId: "VIG-901",
    guardName: "Officer Jerome Sterling",
    site: "Phoenix Park Village 2",
    post: "Main Gate 1",
    challengeType: "Micro-Biometric Touch",
    time: "2026-10-03 02:15:30",
    responseTime: "4.2s",
    result: "PASSED",
    supervisorAction: "Verified Awake",
  },
  {
    _id: "vig-2",
    challengeId: "VIG-902",
    guardName: "Officer Christopher Powell",
    site: "Phoenix Park Village 2",
    post: "Gate 2 Commercial Entry",
    challengeType: "Gyro Random Tap",
    time: "2026-10-03 02:15:30",
    responseTime: "90s",
    result: "FAILED",
    supervisorAction: "Voice Check Required",
  },
  {
    _id: "vig-3",
    challengeId: "VIG-903",
    guardName: "Officer Dave Campbell",
    site: "Phoenix Park Village 2",
    post: "Main Gate 1",
    challengeType: "NFC Checkpoint Beacon",
    time: "2026-10-03 02:15:30",
    responseTime: "8.5s",
    result: "PASSED",
    supervisorAction: "Verified Awake",
  },
];

export const DUMMY_PATROL_TOURS: IPatrolTourItem[] = [
  {
    _id: "tour-1",
    tourCode: "TR-101",
    title: "Sector Bravo Perimeter Loop",
    site: "Phoenix Park Village 2",
    assignedGuard: "Officer Christopher Powell",
    status: "IN PROGRESS",
    checkpointsScanned: 6,
    totalCheckpoints: 8,
    completionPercentage: 75,
    startTime: "02:00 AM",
    expectedTime: "02:45 AM",
    missedCheckpoints: 0,
    checkpoints: [
      {
        _id: "cp-1",
        code: "CP-05 Phase 2 Boundary Wall",
        nodeId: "CP-NODE-05",
        time: "02:34 AM",
        status: "COMPLETED",
      },
      {
        _id: "cp-2",
        code: "CP-06 Drainage Culvert Post",
        nodeId: "CP-NODE-06",
        time: "02:40 AM",
        status: "COMPLETED",
      },
      {
        _id: "cp-3",
        code: "CP-07 Substation Enclosure",
        nodeId: "CP-NODE-07",
        time: "PENDING",
        status: "PENDING",
      },
      {
        _id: "cp-4",
        code: "CP-08 Gate 2 Return Post",
        nodeId: "CP-NODE-08",
        time: "PENDING",
        status: "PENDING",
      },
    ],
  },
  {
    _id: "tour-2",
    tourCode: "TR-102",
    title: "Marine Cliffside Tour",
    site: "Ocean Ridge Heights Estate",
    assignedGuard: "Officer Omar Farquharson",
    status: "OVERDUE",
    checkpointsScanned: 0,
    totalCheckpoints: 6,
    completionPercentage: 0,
    startTime: "01:30 AM",
    expectedTime: "02:15 AM",
    missedCheckpoints: 0,
    checkpoints: [
      {
        _id: "cp-201",
        code: "CP-01 Coastal Gatehouse",
        nodeId: "CP-NODE-01",
        time: "PENDING",
        status: "PENDING",
      },
      {
        _id: "cp-202",
        code: "CP-02 Lookout Point Alpha",
        nodeId: "CP-NODE-02",
        time: "PENDING",
        status: "PENDING",
      },
    ],
  },
];

export const DUMMY_STANDING_ORDERS: IStandingOrderItem[] = [
  {
    _id: "sop-1",
    code: "PPV2-SOG-PPV2-GATE1",
    title: "Main Gate Commercial Delivery & Heavy Freight Protocol",
    description:
      "All flatbeds and heavy construction vehicles exceeding 3 axles must have prior resident QR pass or property management clearance.",
    signedCount: 14,
    totalGuards: 14,
    category: "Access Control",
    reviewer: "Capt. H. Vance",
    version: "v1.2",
    instructions:
      "Inspect all delivery manifests, ensure escort vehicles are present for 3+ axle trucks, and log entry timestamps into the digital guard book.",
    requireDigitalSignature: true,
  },
  {
    _id: "sop-2",
    code: "SOP-2026-EMERGENCY",
    title: "Immediate Escalation & Firearm Proportionality Protocol",
    description:
      "Armed guards must observe proportional tactical response under Jamaican Common Law and PSRA regulations.",
    signedCount: 14,
    totalGuards: 14,
    category: "Access Control",
    reviewer: "Capt. H. Vance",
    version: "v2.0",
    instructions:
      "Firearm discharge is an absolute last resort strictly in defense of life. Notify Command Centre and call JCF 119 immediately upon unholstering.",
    requireDigitalSignature: true,
  },
];
