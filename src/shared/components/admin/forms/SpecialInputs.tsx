"use client";

import { forwardRef, useId, useState, type InputHTMLAttributes } from "react";
import { FormInput } from "@/shared/components/ui/FormInput";
import { FormSelect } from "@/shared/components/ui/FormSelect";
import { Button } from "@/shared/components/ui/Button";
import { formatFileSize } from "@/shared/lib/format";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

/**
 * Amount with its currency. The currency is fixed to USD unless `currencyName` is given, in which case
 * staff choose USD or KHR (riel has no cents).
 */
export const MoneyInput = forwardRef<
  HTMLInputElement,
  InputProps & { currencyName?: string; defaultCurrency?: "USD" | "KHR" }
>(({ currencyName, defaultCurrency = "USD", className, ...props }, ref) => {
  const [currency, setCurrency] = useState(defaultCurrency);
  const currencyId = useId();
  return (
    <div className="flex gap-2">
      {currencyName ? (
        <div className="w-24 shrink-0">
          <label htmlFor={currencyId} className="sr-only">
            Currency
          </label>
          <FormSelect
            id={currencyId}
            inputSize="md"
            name={currencyName}
            value={currency}
            onChange={(event) => setCurrency(event.target.value as "USD" | "KHR")}
          >
            <option value="USD">USD</option>
            <option value="KHR">KHR</option>
          </FormSelect>
        </div>
      ) : (
        <span className="inline-flex h-11 md:h-10 shrink-0 items-center rounded-control border border-outline-variant bg-surface-container-low px-3 text-sm font-semibold text-on-surface-variant">
          USD
        </span>
      )}
      <FormInput
        ref={ref}
        inputSize="md"
        type="number"
        inputMode="decimal"
        min={0}
        step={currency === "KHR" ? 1 : 0.01}
        className={`tabular-nums ${className ?? ""}`}
        {...props}
      />
    </div>
  );
});
MoneyInput.displayName = "MoneyInput";

/** File picker that shows the chosen file's name and size, with a way to clear it. */
export const FileInput = forwardRef<HTMLInputElement, InputProps & { accept?: string }>(
  ({ className, onChange, ...props }, ref) => {
    const [file, setFile] = useState<File | null>(null);
    const [inputKey, setInputKey] = useState(0);
    return (
      <div className="space-y-2">
        <FormInput
          key={inputKey}
          ref={ref}
          inputSize="md"
          type="file"
          className={`cursor-pointer py-1.5 ${className ?? ""}`}
          onChange={(event) => {
            setFile(event.target.files?.[0] ?? null);
            onChange?.(event);
          }}
          {...props}
        />
        {file && (
          <div className="flex items-center justify-between gap-3 rounded-control bg-surface-container-low px-3 py-2 text-sm">
            <span className="min-w-0 truncate">
              {file.name}{" "}
              <span className="text-on-surface-variant">({formatFileSize(file.size)})</span>
            </span>
            <Button
              type="button"
              size="compact"
              variant="ghost"
              onClick={() => {
                setFile(null);
                setInputKey((n) => n + 1);
              }}
            >
              Remove
            </Button>
          </div>
        )}
      </div>
    );
  },
);
FileInput.displayName = "FileInput";
