import { Suspense } from "react";
import { LoadingSkeleton } from "@/components/feedback/state-views";
import { NotificationCentre } from "@/features/notifications/components/notification-centre";

export default function NotificationsPage() {
  return (
    <Suspense fallback={<LoadingSkeleton rows={4} />}>
      <NotificationCentre />
    </Suspense>
  );
}
