"use client";
import { FormField } from "@/components/motion/form-field";
export function FormFieldPreview() {
  return <div style={{width:"min(320px,100%)"}}><FormField label="Workspace" hint="Shown on invoices." required><input defaultValue="Kompz" style={{width:"100%",height:36,borderRadius:10,border:"1px solid #d4d4d8",padding:"0 12px",background:"transparent",color:"inherit"}} /></FormField></div>;
}
