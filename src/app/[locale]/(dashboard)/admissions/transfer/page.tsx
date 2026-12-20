import { Suspense } from "react";
import { LoadingSkeleton } from "@/components/feedback/state-views";
import { TransferReviewQueue } from "@/features/transfer/components/transfer-review-queue";

export default function AdmissionsTransferPage() {
  return (
    <Suspense fallback={<LoadingSkeleton rows={5} />}>
      <TransferReviewQueue />
    </Suspense>
  );
}
