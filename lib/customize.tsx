"use client";

import { createContext, type ReactNode, useContext, useMemo, useState } from "react";

/** Live Customize panel values for a Kompz Original preview. */
export type CustomizeValues = {
  color: string;
  size: number;
  radius: number;
  speed: number;
  text: string;
  density: number;
  theme: "light" | "dark" | "system";
};

export const CUSTOMIZE_DEFAULTS: CustomizeValues = {
  color: "#2563eb",
  size: 1,
  radius: 16,
  speed: 1,
  text: "Kompz",
  density: 1,
  theme: "system",
};

type CustomizeContextValue = {
  values: CustomizeValues;
  setValues: (next: CustomizeValues) => void;
};

const CustomizeContext = createContext<CustomizeContextValue | null>(null);

export function CustomizeProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<CustomizeValues>(CUSTOMIZE_DEFAULTS);
  const memo = useMemo(() => ({ values, setValues }), [values]);
  return <CustomizeContext.Provider value={memo}>{children}</CustomizeContext.Provider>;
}

/** Preview-only hook. Library components still take the same fields as props. */
export function useCustomize(): CustomizeValues {
  return useContext(CustomizeContext)?.values ?? CUSTOMIZE_DEFAULTS;
}

export function useCustomizeControls() {
  return useContext(CustomizeContext);
}
