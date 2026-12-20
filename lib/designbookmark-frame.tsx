"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
/** DesignBookmark embeds ship their own light/dark tokens keyed off
 * data-theme on their html element and a motion:theme message. Without
 * syncing, every embed stayed a black box in the white theme. */
export function DesignbookmarkFrame({ title, html }: { title: string; html: string }) {
  const { resolvedTheme } = useTheme();
  const ref = useRef<HTMLIFrameElement>(null);
  const theme = resolvedTheme === "light" ? "light" : "dark";
  const themed = html.replace('<html lang="en">', `<html lang="en" data-theme="${theme}">`);
  useEffect(() => {
    ref.current?.contentWindow?.postMessage({ type: "motion:theme", theme }, "*");
  }, [theme]);
  return (
    <iframe
      key={theme}
      ref={ref}
      title={title}
      srcDoc={themed}
      onLoad={() => ref.current?.contentWindow?.postMessage({ type: "motion:theme", theme }, "*")}
      style={{ width: "100%", height: 360, border: 0, borderRadius: 16, background: theme === "light" ? "#fff" : "#000" }}
    />
  );
}
