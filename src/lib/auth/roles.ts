export type UserRole =
  | "APPLICANT"
  | "STUDENT"
  | "TEACHER"
  | "ADMISSIONS"
  | "ACADEMIC_AFFAIRS"
  | "ACCOUNTING"
  | "MANAGEMENT"
  | "TECH_ADMIN";

export interface NavItem {
  key: string;
  href: string;
  roles: UserRole[];
}

export const ROLE_NAV_ITEMS: NavItem[] = [
  {
    key: "dashboard",
    href: "/dashboard",
    roles: [
      "APPLICANT",
      "STUDENT",
      "TEACHER",
      "ADMISSIONS",
      "ACADEMIC_AFFAIRS",
      "MANAGEMENT",
      "TECH_ADMIN",
    ],
  },
  {
    key: "applications",
    href: "/admissions/applications",
    roles: ["ADMISSIONS", "APPLICANT"],
  },
  {
    key: "registrationValidation",
    href: "/admissions/registrations",
    roles: ["ADMISSIONS"],
  },
  {
    key: "students",
    href: "/students",
    roles: ["ADMISSIONS", "ACADEMIC_AFFAIRS"],
  },
  {
    key: "academicStructure",
    href: "/academic/structure",
    roles: ["ACADEMIC_AFFAIRS"],
  },
  {
    key: "curriculum",
    href: "/academic/curriculum",
    roles: ["ACADEMIC_AFFAIRS"],
  },
  {
    key: "teachers",
    href: "/academic/teachers",
    roles: ["ACADEMIC_AFFAIRS"],
  },
  {
    key: "myCourses",
    href: "/student/courses",
    roles: ["STUDENT"],
  },
  {
    key: "mySubjects",
    href: "/teacher/subjects",
    roles: ["TEACHER"],
  },
  {
    key: "announcements",
    href: "/announcements",
    roles: ["ADMISSIONS", "ACADEMIC_AFFAIRS", "MANAGEMENT", "STUDENT", "TEACHER"],
  },
  {
    key: "users",
    href: "/admin/users",
    roles: ["TECH_ADMIN"],
  },
  {
    key: "auditLog",
    href: "/admin/audit-log",
    roles: ["TECH_ADMIN", "MANAGEMENT"],
  },
];
