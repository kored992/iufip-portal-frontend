import { Suspense } from "react";
import { LoadingSkeleton } from "@/components/feedback/state-views";
import { ClassLists } from "@/features/teacher-workspace/components/class-lists";

export default function TeacherClassesPage() {
  return (
    <Suspense fallback={<LoadingSkeleton rows={5} />}>
      <ClassLists />
    </Suspense>
  );
}
