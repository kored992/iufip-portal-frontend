"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslations } from "next-intl";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { curriculumService } from "../services/curriculum-service";

type FormValues = {
  code: string;
  title: string;
  credits: number;
  departmentId: string;
  level: "100" | "200" | "300" | "400" | "500";
  semester: "FIRST" | "SECOND";
};

interface AddCourseDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
  departments: { value: string; label: string }[];
}

export function AddCourseDialog({ open, onClose, onCreated, departments }: AddCourseDialogProps) {
  const t = useTranslations("curriculum");
  const schema = z.object({
    code: z.string().min(3, t("validation.codeRequired")),
    title: z.string().min(3, t("validation.titleRequired")),
    credits: z.number().min(1, t("validation.creditsMin")),
    departmentId: z.string().min(1, t("validation.departmentRequired")),
    level: z.enum(["100", "200", "300", "400", "500"]),
    semester: z.enum(["FIRST", "SECOND"]),
  });
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { level: "100", semester: "FIRST", credits: 3 }
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await curriculumService.create(data);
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
        <div className="grid grid-cols-2 gap-4">
          <Input label={t("code")} {...register("code")} error={errors.code?.message} />
          <Input 
            label={t("credits")} 
            type="number" 
            {...register("credits", { valueAsNumber: true })} 
            error={errors.credits?.message} 
          />
        </div>
        <Input label={t("courseTitle")} {...register("title")} error={errors.title?.message} />
        <div className="grid grid-cols-2 gap-4">
          <Select label={t("department")} options={departments} {...register("departmentId")} error={errors.departmentId?.message} />
          <Select 
            label={t("level")} 
            options={["100","200","300","400","500"].map(l => ({ value: l, label: l }))} 
            {...register("level")} 
          />
        </div>
        <Select 
          label={t("semester")} 
          options={[{ value: "FIRST", label: t("firstSemester") }, { value: "SECOND", label: t("secondSemester") }]} 
          {...register("semester")} 
        />
        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="ghost" onClick={onClose}>{t("cancel")}</Button>
          <Button type="submit" variant="create" loading={isSubmitting}>{t("save")}</Button>
        </div>
      </form>
    </Dialog>
  );
}
