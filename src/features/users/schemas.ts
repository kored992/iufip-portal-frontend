import { z } from "zod";

const roleEnum = z.enum([
  "APPLICANT",
  "STUDENT",
  "TEACHER",
  "ADMISSIONS",
  "ACADEMIC_AFFAIRS",
  "ACCOUNTING",
  "MANAGEMENT",
  "TECH_ADMIN",
]);

export const inviteUserSchema = z.object({
  email: z.email(),
  role: roleEnum,
});

export const editRoleSchema = z.object({
  role: roleEnum,
});

export type InviteUserFormValues = z.infer<typeof inviteUserSchema>;
export type EditRoleFormValues = z.infer<typeof editRoleSchema>;
