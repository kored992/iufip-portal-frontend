"use client";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { requirementsService } from "../services/requirements-service";

type FormValues = {
  name: string;
  description: string;
  isMandatory: boolean;
  allowedFileTypes: string;
  maxSizeMB: number;
};

interface AddRequirementDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export function AddRequirementDialog({
  open,
  onClose,
  onCreated,
}: AddRequirementDialogProps) {
  const t = useTranslations("requirements");
  const schema = z.object({
    name: z.string().min(3, t("validation.nameRequired")),
    description: z.string().min(5, t("validation.descriptionRequired")),
    isMandatory: z.boolean(),
    allowedFileTypes: z.string().min(1, t("validation.fileTypesRequired")),
    maxSizeMB: z.number().min(1, t("validation.maxSizeMin")),
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      isMandatory: true,
      allowedFileTypes: "pdf,jpg",
      maxSizeMB: 5,
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      // Parse comma-separated string into an array
      const parsedData = {
        ...data,
        allowedFileTypes: data.allowedFileTypes.split(",").map((s) => s.trim()),
      };
      await requirementsService.create(parsedData);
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
        <Input
          label={t("name")}
          {...register("name")}
          error={errors.name?.message}
        />
        <Input
          label={t("descriptionLabel")}
          {...register("description")}
          error={errors.description?.message}
        />

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isMandatory"
            {...register("isMandatory")}
            className="h-4 w-4 rounded border-gray-300"
          />
          <label
            htmlFor="isMandatory"
            className="text-sm font-medium text-[var(--iufip-text)]"
          >
            {t("mandatory")}
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label={t("allowedFileTypes")}
            {...register("allowedFileTypes")}
            error={errors.allowedFileTypes?.message}
            hint={t("fileTypesHint")}
          />
          <Input
            label={t("maxSize")}
            type="number"
            {...register("maxSizeMB", { valueAsNumber: true })}
            error={errors.maxSizeMB?.message}
          />
        </div>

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
