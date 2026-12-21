"use client";

import { Mic, Paperclip, Send } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { SPRING_PRESS } from "@/lib/ease";
import { useMessages } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const kompPromptComposerMessages = {
  attach: "Attach a file",
  voice: "Record a voice note",
  send: "Send prompt",
  placeholder: "Ask the agent to do something",
};

export interface KompPromptComposerProps {
  /** Accent colour for the send button. Default: "#2563eb" */
  color?: string;
  /** Scale of the composer. Default: 1 */
  size?: number;
  /** Corner radius in pixels. Default: 16 */
  radius?: number;
  /** Motion speed multiplier. Default: 1 */
  speed?: number;
  /** Placeholder and heading text. Default: "Kompz" */
  text?: string;
  /** Extra classes on the root. */
  className?: string;
  /** Translated labels. */
  labels?: Partial<typeof kompPromptComposerMessages>;
}

/** Prompt composer with attachments, voice and a spring send. */
export function KompPromptComposer({
  color = "#2563eb",
  size = 1,
  radius = 16,
  speed = 1,
  text = "Kompz",
  className,
  labels,
}: KompPromptComposerProps) {
  const t = useMessages("kompPromptComposer", kompPromptComposerMessages, labels);
  const reduce = useReducedMotion();
  const [value, setValue] = useState("");
  const [files, setFiles] = useState<string[]>([]);
  const [listening, setListening] = useState(false);

  return (
    <div
      className={cn("w-full max-w-md border border-border bg-card p-3 text-foreground shadow-sm", className)}
      style={{ borderRadius: radius, transform: `scale(${size})`, transformOrigin: "center" }}
    >
      <p className="mb-2 text-xs font-medium text-muted-foreground">{text}</p>
      {files.length ? (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {files.map((file) => (
            <span key={file} className="rounded-full bg-muted px-2 py-0.5 text-xs">{file}</span>
          ))}
        </div>
      ) : null}
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={t("placeholder")}
        rows={3}
        className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
      <div className="mt-2 flex items-center justify-between">
        <div className="flex gap-1">
          <button
            type="button"
            aria-label={t("attach")}
            onClick={() => setFiles((current) => [...current, `brief-${current.length + 1}.pdf`])}
            className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Paperclip className="size-4" />
          </button>
          <motion.button
            type="button"
            aria-label={t("voice")}
            aria-pressed={listening}
            onClick={() => setListening((v) => !v)}
            animate={reduce ? undefined : { scale: listening ? 1.06 : 1 }}
            transition={{ ...SPRING_PRESS, stiffness: 500 * speed }}
            className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Mic className="size-4" />
          </motion.button>
        </div>
        <motion.button
          type="button"
          aria-label={t("send")}
          whileTap={reduce ? undefined : { scale: 0.96 }}
          transition={{ ...SPRING_PRESS, stiffness: 500 * speed }}
          className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-white"
          style={{ background: color }}
        >
          <Send className="size-3.5" />
          {t("send")}
        </motion.button>
      </div>
    </div>
  );
}
