"use client";
import { DatePicker } from "@/components/motion/date-picker";
export function DatePickerPreview() {
  return (
    <div style={{ width: "min(320px,100%)" }}>
      <DatePicker label="Ship date" defaultValue={new Date(2026, 11, 20)} />
    </div>
  );
}
