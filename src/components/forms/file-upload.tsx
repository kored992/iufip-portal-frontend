"use client";

import { cn } from "@/lib/utils";
import { Cancel01Icon, CloudUploadIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import * as React from "react";

export interface FileUploadProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  label?: string;
  hint?: string;
  error?: string;
  onFileSelect?: (file: File | null) => void;
  accept?: string;
  maxSizeMB?: number;
}

export const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>(
  (
    {
      className,
      label,
      hint,
      error,
      onFileSelect,
      accept,
      maxSizeMB = 10,
      disabled,
      id,
      ...props
    },
    ref
  ) => {
    const t = useTranslations("fileUpload");
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const [dragActive, setDragActive] = React.useState(false);
    const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
    const [localError, setLocalError] = React.useState<string | null>(null);
    const inputRef = React.useRef<HTMLInputElement | null>(null);

    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const handleFile = (file: File | undefined) => {
      setLocalError(null);
      if (!file) return;

      if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
        setLocalError(t("sizeError", { size: maxSizeMB }));
        onFileSelect?.(null);
        return;
      }

      setSelectedFile(file);
      onFileSelect?.(file);
    };

    const onDrag = (event: React.DragEvent) => {
      event.preventDefault();
      event.stopPropagation();
      if (disabled) return;
      if (event.type === "dragenter" || event.type === "dragover") {
        setDragActive(true);
      } else if (event.type === "dragleave") {
        setDragActive(false);
      }
    };

    const onDrop = (event: React.DragEvent) => {
      event.preventDefault();
      event.stopPropagation();
      setDragActive(false);
      if (disabled) return;
      handleFile(event.dataTransfer.files?.[0]);
    };

    const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      handleFile(event.target.files?.[0]);
    };

    const clearFile = () => {
      setSelectedFile(null);
      setLocalError(null);
      onFileSelect?.(null);
      if (inputRef.current) inputRef.current.value = "";
    };

    const displayError = error || localError;
    const acceptLabel = accept
      ? accept
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
          .join(", ")
      : t("anyFile");

    return (
      <div className={cn("flex w-full flex-col gap-2", className)}>
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-[var(--iufip-text)]">
            {label}
          </label>
        )}

        <div
          onDragEnter={onDrag}
          onDragOver={onDrag}
          onDragLeave={onDrag}
          onDrop={onDrop}
          className={cn(
            "rounded-lg bg-[var(--iufip-input-bg)] p-6 transition-colors duration-100",
            dragActive && "bg-[var(--iufip-selected)]",
            displayError && "ring-2 ring-[var(--iufip-error)]",
            disabled && "opacity-50"
          )}
        >
          <input
            ref={inputRef}
            id={inputId}
            type="file"
            className="sr-only"
            onChange={onChange}
            accept={accept}
            disabled={disabled}
            aria-invalid={Boolean(displayError)}
            aria-describedby={displayError ? `${inputId}-error` : undefined}
            {...props}
          />

          {selectedFile ? (
            <div className="flex items-center justify-between gap-4 text-left">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--iufip-selected)] text-[var(--iufip-blue)]">
                  <HugeiconsIcon icon={CloudUploadIcon} size={20} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[var(--iufip-text)]">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-[var(--iufip-text-secondary)]">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <label
                  htmlFor={inputId}
                  className={cn(
                    "cursor-pointer rounded-full px-3 py-2 text-sm font-medium text-[var(--iufip-blue)]",
                    disabled && "pointer-events-none"
                  )}
                >
                  {t("replaceFile")}
                </label>
                <button
                  type="button"
                  onClick={clearFile}
                  disabled={disabled}
                  className="rounded-full p-2 text-[var(--iufip-text-secondary)] hover:bg-[var(--iufip-white)] hover:text-[var(--iufip-error)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--iufip-blue)]"
                  aria-label={t("removeFile")}
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={20} />
                </button>
              </div>
            </div>
          ) : (
            <label
              htmlFor={inputId}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-2 text-center",
                disabled && "cursor-not-allowed"
              )}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--iufip-white)] text-[var(--iufip-blue)]">
                <HugeiconsIcon icon={CloudUploadIcon} size={20} />
              </span>
              <span className="text-sm text-[var(--iufip-text)]">
                <span className="font-medium text-[var(--iufip-blue)]">{t("clickToUpload")}</span>{" "}
                {t("orDragAndDrop")}
              </span>
              <span className="text-xs text-[var(--iufip-text-secondary)]">
                {acceptLabel}. {t("maxSize", { size: maxSizeMB })}
              </span>
            </label>
          )}
        </div>

        {displayError ? (
          <p id={`${inputId}-error`} className="text-xs font-medium text-[var(--iufip-error)]" role="alert">
            {displayError}
          </p>
        ) : hint ? (
          <p className="text-xs text-[var(--iufip-text-muted)]">{hint}</p>
        ) : null}
      </div>
    );
  }
);
FileUpload.displayName = "FileUpload";
