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
import { academicStructureService } from "../services/academic-structure-service";
import type { Faculty } from "../types";

type FacultyValues = {
  name: string;
  code: string;
};

type DeptValues = {
  facultyId: string;
  name: string;
  code: string;
};

interface AddStructureDialogProps {
  type: "faculty" | "department" | null;
  faculties: Faculty[];
  onClose: () => void;
  onCreated: () => void;
}

export function AddStructureDialog({ type, faculties, onClose, onCreated }: AddStructureDialogProps) {
  const t = useTranslations("academicStructure");

  const facultySchema = z.object({
    name: z.string().min(2, t("validation.nameRequired")),
    code: z.string().min(2, t("validation.codeRequired")),
  });

  const deptSchema = z.object({
    facultyId: z.string().min(1, t("validation.facultyRequired")),
    name: z.string().min(2, t("validation.nameRequired")),
    code: z.string().min(2, t("validation.codeRequired")),
  });

  const facultyForm = useForm<FacultyValues>({ resolver: zodResolver(facultySchema) });
  const deptForm = useForm<DeptValues>({ resolver: zodResolver(deptSchema) });

  // FIXED: Replaced `any` with a union type
  const onSubmit = async (data: FacultyValues | DeptValues) => {
    try {
      if (type === "faculty") {
        await academicStructureService.createFaculty(data as FacultyValues);
      } else {
        await academicStructureService.createDepartment(data as DeptValues);
      }
      facultyForm.reset();
      deptForm.reset();
      onCreated();
      onClose();
    } catch {
      alert(t("createError"));
    }
  };

  if (!type) return null;

  return (
    <Dialog
      open={!!type}
      onClose={onClose}
      title={type === "faculty" ? t("addFaculty") : t("addDepartment")}
      size="md"
    >
      <form
        onSubmit={type === "faculty" ? facultyForm.handleSubmit(onSubmit) : deptForm.handleSubmit(onSubmit)}
        className="space-y-4"
      >
        {type === "department" && (
          <Select
            label={t("faculty")}
            options={faculties.map((f) => ({ value: f.id, label: f.name }))}
            {...deptForm.register("facultyId")}
            error={deptForm.formState.errors.facultyId?.message}
          />
        )}
        
        {type === "faculty" ? (
          <>
            <Input label={t("name")} {...facultyForm.register("name")} error={facultyForm.formState.errors.name?.message} />
            <Input label={t("code")} {...facultyForm.register("code")} error={facultyForm.formState.errors.code?.message} />
          </>
        ) : (
          <>
            <Input label={t("name")} {...deptForm.register("name")} error={deptForm.formState.errors.name?.message} />
            <Input label={t("code")} {...deptForm.register("code")} error={deptForm.formState.errors.code?.message} />
          </>
        )}

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="ghost" onClick={onClose}>{t("cancel")}</Button>
          <Button type="submit" variant="create" loading={facultyForm.formState.isSubmitting || deptForm.formState.isSubmitting}>
            {t("save")}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
