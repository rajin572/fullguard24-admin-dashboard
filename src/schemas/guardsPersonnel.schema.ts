import { z } from "zod";

export type OfficerFormMode = "enrol" | "edit";

/** A select can't have an empty value, so "no site" needs its own. */
export const NO_SITE = "none";

/** Required to enrol, so an edit can't blank them once they are saved. */
export type OfficerLockedField = "phone" | "psraNumber" | "psraExpiresAt" | "baseSalary";

const LOCKED_FIELD_LABELS: Record<OfficerLockedField, string> = {
  phone: "Mobile contact",
  psraNumber: "PSRA registration number",
  psraExpiresAt: "PSRA expiration date",
  baseSalary: "Base salary",
};

/** Enrolling needs every locked field; editing only needs the ones that are already saved. */
export const officerSchema = (mode: OfficerFormMode, savedFields: OfficerLockedField[] = []) =>
  z
    .object({
      firstName: z.string().trim().min(1, "First name is required"),
      lastName: z.string().trim().min(1, "Last name is required"),
      email: z.string().trim(),
      password: z.string(),
      phone: z.string().trim(),
      emergencyContact: z.string().trim(),
      operationalRole: z.string(),
      psraNumber: z.string().trim(),
      psraExpiresAt: z.date().optional(),
      policeClearance: z.string().trim(),
      baseSalary: z.string().trim(),
      deviceId: z.string().trim(),
      deviceModel: z.string().trim(),
      deviceImei: z.string().trim(),
      endorsements: z.array(z.string()),
      faceImage: z.instanceof(File).optional(),
      siteId: z.string(),
      tacticalPost: z.string().trim(),
    })
    .superRefine((values, ctx) => {
      const issue = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
      const isEnrol = mode === "enrol";

      const required = isEnrol ? (Object.keys(LOCKED_FIELD_LABELS) as OfficerLockedField[]) : savedFields;
      required.forEach((field) => {
        if (!values[field]) issue(field, `${LOCKED_FIELD_LABELS[field]} is required`);
      });
      if (values.baseSalary && !(Number(values.baseSalary) >= 1)) issue("baseSalary", "Enter a number of 1 or more");

      if (!isEnrol) return;
      if (!z.string().email().safeParse(values.email).success) issue("email", "Enter a valid email");
      if (values.password.length < 8) issue("password", "Temporary password must be at least 8 characters");
      if (!values.faceImage) issue("faceImage", "Face verification photo is required");
      if (values.siteId !== NO_SITE && !values.tacticalPost) issue("tacticalPost", "Assigned post is required for this site");
    });

export type OfficerFormValues = z.infer<ReturnType<typeof officerSchema>>;

export const officerDeviceSchema = z.object({
  deviceModel: z.string().trim().min(1, "Hardware model is required"),
  deviceId: z.string().trim().min(1, "Device asset ID is required"),
  deviceImei: z.string().trim(),
});

export type OfficerDeviceFormValues = z.infer<typeof officerDeviceSchema>;

export const credentialSchema = z.object({
  qualificationName: z.string().trim().min(1, "Qualification name is required"),
  certifyingInstitution: z.string().trim().min(1, "Certifying institution is required"),
  certificateNumber: z.string().trim().min(1, "Certificate number is required"),
  expiresAt: z.date({ error: "Expiry / renewal date is required" }),
});

export type CredentialFormValues = z.infer<typeof credentialSchema>;
