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
import { teachersService } from "../services/teachers-service";

const schema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(5, "Phone is required"),
  departmentId: z.string().min(1, "Department is required"),
});

type FormValues = z.infer<typeof schema>;

interface AddTeacherDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
  departments: { value: string; label: string }[];
}

export function AddTeacherDialog({ open, onClose, onCreated, departments }: AddTeacherDialogProps) {
  const t = useTranslations("teachers");
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await teachersService.create(data);
      reset();
      onCreated();
      onClose();
    } catch {
      alert("Failed to create");
    }
  };

  return (
    <Dialog open={open} onClose={onClose} title={t("addTitle")} size="lg">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input label={t("firstName")} {...register("firstName")} error={errors.firstName?.message} />
          <Input label={t("lastName")} {...register("lastName")} error={errors.lastName?.message} />
        </div>
        <Input label={t("email")} type="email" {...register("email")} error={errors.email?.message} />
        <Input label={t("phone")} type="tel" {...register("phone")} error={errors.phone?.message} />
        <Select
          label={t("department")}
          options={departments}
          {...register("departmentId")}
          error={errors.departmentId?.message}
        />
        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="ghost" onClick={onClose}>{t("cancel")}</Button>
          <Button type="submit" variant="create" loading={isSubmitting}>{t("save")}</Button>
        </div>
      </form>
    </Dialog>
  );
}
