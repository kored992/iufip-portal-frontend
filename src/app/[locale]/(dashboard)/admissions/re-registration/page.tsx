import { Suspense } from "react";
import { LoadingSkeleton } from "@/components/feedback/state-views";
import { ReregistrationReviewQueue } from "@/features/reregistration/components/reregistration-review-queue";

export default function AdmissionsReregistrationPage() {
  return (
    <Suspense fallback={<LoadingSkeleton rows={5} />}>
      <ReregistrationReviewQueue />
    </Suspense>
  );
}
