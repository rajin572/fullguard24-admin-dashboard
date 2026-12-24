export interface IGuardTranscriptModule {
  id: string;
  name: string;
  score: string;
  status: "PASSED" | "CERTIFIED";
}

export interface IGuardTranscriptDetail {
  transcriptNumber: string;
  officerName: string;
  employeeId: string;
  psraLicense: string;
  licenseStatus: string;
  modules: IGuardTranscriptModule[];
  trainingDirector: string;
  digitalHash: string;
}
