import { HugeiconsIcon } from "@hugeicons/react";
import { 
  DashboardSquare01Icon, 
  UserGroupIcon, 
  Shield01Icon, 
  Calendar03Icon, 
  Building04Icon, 
  TeacherIcon,
  BookOpen01Icon,
  UserCheck01Icon,
  File01Icon,
  ArrowLeftRightIcon,
  Megaphone01Icon,
  Analytics01Icon,
} from "@hugeicons/core-free-icons";
import type { ReactNode } from "react";

export type UserRole =
  | "APPLICANT" | "STUDENT" | "TEACHER" | "ADMISSIONS" | "ACADEMIC_AFFAIRS" | "ACCOUNTING" | "MANAGEMENT" | "TECH_ADMIN";

export interface NavItem {
  key: string;
  href: string;
  icon: ReactNode;
  roles: UserRole[];
}

const iconProps = { size: 20, variant: "stroke-rounded" as const };

export const ROLE_NAV_ITEMS: NavItem[] = [
  { key: "teacherDashboard", href: "/teacher", icon: <HugeiconsIcon icon={DashboardSquare01Icon} {...iconProps} />, roles: ["TEACHER"] },
  { key: "dashboard", href: "/dashboard", icon: <HugeiconsIcon icon={DashboardSquare01Icon} {...iconProps} />, roles: ["TECH_ADMIN", "MANAGEMENT", "ACADEMIC_AFFAIRS", "ADMISSIONS", "APPLICANT", "STUDENT", "ACCOUNTING"] },
  { key: "reports", href: "/reports", icon: <HugeiconsIcon icon={Analytics01Icon} {...iconProps} />, roles: ["ADMISSIONS", "ACADEMIC_AFFAIRS", "MANAGEMENT", "TECH_ADMIN"] },
  { key: "mySubjects", href: "/teacher/subjects", icon: <HugeiconsIcon icon={BookOpen01Icon} {...iconProps} />, roles: ["TEACHER"] },
  { key: "classLists", href: "/teacher/classes", icon: <HugeiconsIcon icon={UserCheck01Icon} {...iconProps} />, roles: ["TEACHER"] },
  { key: "myReRegistration", href: "/student/re-registration", icon: <HugeiconsIcon icon={File01Icon} {...iconProps} />, roles: ["STUDENT"] },
  { key: "reRegistration", href: "/admissions/re-registration", icon: <HugeiconsIcon icon={UserCheck01Icon} {...iconProps} />, roles: ["ADMISSIONS", "ACADEMIC_AFFAIRS"] },
  { key: "myTransfer", href: "/student/transfer", icon: <HugeiconsIcon icon={ArrowLeftRightIcon} {...iconProps} />, roles: ["STUDENT"] },
  { key: "transfers", href: "/admissions/transfer", icon: <HugeiconsIcon icon={ArrowLeftRightIcon} {...iconProps} />, roles: ["ADMISSIONS", "ACADEMIC_AFFAIRS"] },
  { key: "announcements", href: "/announcements", icon: <HugeiconsIcon icon={Megaphone01Icon} {...iconProps} />, roles: ["ADMISSIONS", "ACADEMIC_AFFAIRS", "MANAGEMENT", "TECH_ADMIN"] },
  { key: "reRegistrationWindows", href: "/dashboard/admin/re-registration", icon: <HugeiconsIcon icon={Calendar03Icon} {...iconProps} />, roles: ["TECH_ADMIN", "MANAGEMENT", "ACADEMIC_AFFAIRS"] },
  { key: "users", href: "/dashboard/admin/users", icon: <HugeiconsIcon icon={UserGroupIcon} {...iconProps} />, roles: ["TECH_ADMIN", "MANAGEMENT"] },
  { key: "auditLog", href: "/dashboard/admin/audit-logs", icon: <HugeiconsIcon icon={Shield01Icon} {...iconProps} />, roles: ["TECH_ADMIN"] },
  { key: "academicYears", href: "/dashboard/admin/academic-years", icon: <HugeiconsIcon icon={Calendar03Icon} {...iconProps} />, roles: ["TECH_ADMIN", "MANAGEMENT", "ACADEMIC_AFFAIRS"] },
  { key: "academicStructure", href: "/dashboard/admin/academic-structure", icon: <HugeiconsIcon icon={Building04Icon} {...iconProps} />, roles: ["TECH_ADMIN", "MANAGEMENT", "ACADEMIC_AFFAIRS"] },
  { key: "teachers", href: "/dashboard/admin/teachers", icon: <HugeiconsIcon icon={TeacherIcon} {...iconProps} />, roles: ["TECH_ADMIN", "MANAGEMENT", "ACADEMIC_AFFAIRS"] },
  { key: "curriculum", href: "/dashboard/admin/curriculum", icon: <HugeiconsIcon icon={BookOpen01Icon} {...iconProps} />, roles: ["TECH_ADMIN", "MANAGEMENT", "ACADEMIC_AFFAIRS"] },
  { key: "assignments", href: "/dashboard/admin/assignments", icon: <HugeiconsIcon icon={UserCheck01Icon} {...iconProps} />, roles: ["TECH_ADMIN", "MANAGEMENT", "ACADEMIC_AFFAIRS"] },
  { key: "requirements", href: "/dashboard/admin/requirements", icon: <HugeiconsIcon icon={File01Icon} {...iconProps} />, roles: ["TECH_ADMIN", "MANAGEMENT", "ACADEMIC_AFFAIRS"] },
];
