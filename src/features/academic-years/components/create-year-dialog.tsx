"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useTranslations } from "next-intl";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { academicYearsService } from "../services/academic-years-service";

const schema = z.object({
  name: z.string().min(4, "Name is required (e.g. 2026-2027)"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
});

type FormValues = z.infer<typeof schema>;

interface CreateYearDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export function CreateYearDialog({ open, onClose, onCreated }: CreateYearDialogProps) {
  const t = useTranslations("academicYears");
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await academicYearsService.create(data);
      reset();
      onCreated();
      onClose();
    } catch {
      alert("Failed to create");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} title={t("createTitle")} size="md">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label={t("name")}
          placeholder="2026-2027"
          {...register("name")}
          error={errors.name?.message}
        />
        <Input
          label={t("startDate")}
          type="date"
          {...register("startDate")}
          error={errors.startDate?.message}
        />
        <Input
          label={t("endDate")}
          type="date"
          {...register("endDate")}
          error={errors.endDate?.message}
        />
        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="ghost" onClick={onClose}>
            {t("cancel")}
          </Button>
          <Button type="submit" variant="create" loading={isSubmitting}>
            {t("save")}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
