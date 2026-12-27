import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";

interface NumberInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

/** Whole numbers only. While typing it may be empty; it settles on blur. */
export default function NumberInput({
  label,
  value,
  min,
  max,
  onChange,
  disabled,
}: NumberInputProps) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => setDraft(String(value)), [value]);

  return (
    <Input
      aria-label={label}
      className="w-16 text-center text-sm"
      inputMode="numeric"
      value={draft}
      disabled={disabled}
      onFocus={(e) => e.target.select()}
      onChange={(e) => {
        const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
        setDraft(digits);
        const number = Number(digits);
        if (number >= min && number <= max) onChange(number);
      }}
      onBlur={() => {
        const number = Math.min(max, Math.max(min, Number(draft) || value));
        setDraft(String(number));
        onChange(number);
      }}
    />
  );
}
