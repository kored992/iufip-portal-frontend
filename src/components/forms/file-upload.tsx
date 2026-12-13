"use client";

import { cn } from "@/lib/utils";
import { Cancel01Icon, CloudUploadIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import * as React from "react";

export interface FileUploadProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "onChange"
  > {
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
      ...props
    },
    ref
  ) => {
    const [dragActive, setDragActive] = React.useState(false);
    const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
    const [localError, setLocalError] = React.useState<string | null>(null);
    const inputRef = React.useRef<HTMLInputElement | null>(null);

    // Merge refs
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const handleFile = (file: File | undefined) => {
      setLocalError(null);
      if (!file) return;

      if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
        setLocalError(`File exceeds the ${maxSizeMB}MB size limit.`);
        return;
      }

      setSelectedFile(file);
      onFileSelect?.(file);
    };

    const onDrag = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (disabled) return;
      if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
      else if (e.type === "dragleave") setDragActive(false);
    };

    const onDrop = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);
      if (disabled) return;
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFile(e.dataTransfer.files[0]);
      }
    };

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        handleFile(e.target.files[0]);
      }
    };

    const clearFile = (e: React.MouseEvent) => {
      e.stopPropagation();
      setSelectedFile(null);
      setLocalError(null);
      onFileSelect?.(null);
      if (inputRef.current) inputRef.current.value = "";
    };

    const displayError = error || localError;

    return (
      <div className={cn("w-full flex flex-col gap-1.5", className)}>
        {label && (
          <label className="text-sm font-medium text-[var(--iufip-text)]">
            {label}
          </label>
        )}

        <div
          onClick={() => !disabled && inputRef.current?.click()}
          onDragEnter={onDrag}
          onDragOver={onDrag}
          onDragLeave={onDrag}
          onDrop={onDrop}
          className={cn(
            "relative flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-6 text-center transition-colors",
            disabled
              ? "cursor-not-allowed opacity-60 bg-[var(--iufip-row-alt)]"
              : "cursor-pointer",
            dragActive
              ? "border-[var(--iufip-blue)] bg-[var(--iufip-selected)]"
              : "border-[var(--iufip-row-alt)] bg-[var(--iufip-input-bg)] hover:bg-[var(--iufip-selected)]",
            displayError &&
              "border-[var(--iufip-error)] bg-[var(--iufip-error-tint)]",
            selectedFile && "border-[var(--iufip-blue)] bg-[var(--iufip-white)]"
          )}
        >
          <input
            ref={inputRef}
            type="file"
            className="hidden"
            onChange={onChange}
            accept={accept}
            disabled={disabled}
            {...props}
          />

          {selectedFile ? (
            <div className="flex w-full items-center justify-between gap-4 text-left">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--iufip-selected)] text-[var(--iufip-blue)]">
                  <HugeiconsIcon icon={CloudUploadIcon} size={20} />
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="truncate text-sm font-medium text-[var(--iufip-text)]">
                    {selectedFile.name}
                  </span>
                  <span className="text-xs text-[var(--iufip-text-secondary)]">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={clearFile}
                className="shrink-0 rounded-full p-2 text-[var(--iufip-text-secondary)] hover:bg-[var(--iufip-row-alt)] hover:text-[var(--iufip-error)] transition-colors"
                aria-label="Remove file"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={20} />
              </button>
            </div>
          ) : (
            <>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--iufip-white)] shadow-sm">
                <HugeiconsIcon
                  icon={CloudUploadIcon}
                  size={20}
                  className="text-[var(--iufip-blue)]"
                />
              </div>
              <div className="text-sm text-[var(--iufip-text)]">
                <span className="font-semibold text-[var(--iufip-blue)]">
                  Click to upload
                </span>{" "}
                or drag and drop
              </div>
              <div className="text-xs text-[var(--iufip-text-secondary)]">
                {accept ? accept.replace(/,/g, ", ") : "Any file"} (Max{" "}
                {maxSizeMB}MB)
              </div>
            </>
          )}
        </div>

        {displayError ? (
          <p className="text-xs text-[var(--iufip-error)]" role="alert">
            {displayError}
          </p>
        ) : hint ? (
          <p className="text-xs text-[var(--iufip-text-secondary)]">{hint}</p>
        ) : null}
      </div>
    );
  }
);
FileUpload.displayName = "FileUpload";
