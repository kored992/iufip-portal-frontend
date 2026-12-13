import { AppShell } from "@/components/layout/app-shell";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell 
      userRole="TECH_ADMIN" 
      userName="Admin User" 
      breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }]}
    >
      {children}
    </AppShell>
  );
}
