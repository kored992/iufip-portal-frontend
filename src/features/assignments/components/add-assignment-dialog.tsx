"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslations } from "next-intl";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { assignmentsService } from "../services/assignments-service";

type FormValues = {
  teacherId: string;
  courseId: string;
  academicYearId: string;
};

interface AddAssignmentDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
  teachers: { value: string; label: string }[];
  courses: { value: string; label: string }[];
  academicYears: { value: string; label: string }[];
}

export function AddAssignmentDialog({ open, onClose, onCreated, teachers, courses, academicYears }: AddAssignmentDialogProps) {
  const t = useTranslations("assignments");
  const schema = z.object({
    teacherId: z.string().min(1, t("validation.teacherRequired")),
    courseId: z.string().min(1, t("validation.courseRequired")),
    academicYearId: z.string().min(1, t("validation.academicYearRequired")),
  });
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await assignmentsService.create(data);
      reset();
      onCreated();
      onClose();
    } catch {
      alert(t("createError"));
    }
  };

  return (
    <Dialog open={open} onClose={onClose} title={t("addTitle")} size="lg">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Select label={t("teacher")} options={teachers} {...register("teacherId")} error={errors.teacherId?.message} />
        <Select label={t("course")} options={courses} {...register("courseId")} error={errors.courseId?.message} />
        <Select label={t("academicYear")} options={academicYears} {...register("academicYearId")} error={errors.academicYearId?.message} />
        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="ghost" onClick={onClose}>{t("cancel")}</Button>
          <Button type="submit" variant="create" loading={isSubmitting}>{t("save")}</Button>
        </div>
      </form>
    </Dialog>
  );
}
