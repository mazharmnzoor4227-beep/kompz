"use client";
import { TimePicker } from "@/components/motion/time-picker";
export function TimePickerPreview() {
  return <div style={{width:"min(280px,100%)",minHeight:280}}><TimePicker label="Standup" defaultValue="09:30" /></div>;
}
