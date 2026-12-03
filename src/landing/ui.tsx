// Pieces of the privacy page and its chrome: the frame and the buttons. Neutral bench of the design system: paper, white
// surfaces with the raised ring, and the coral accent for the one action
// (DESIGN.md, "Coral na ação").
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type ButtonTone = "solid" | "outline" | "ghost";

const tones: Record<ButtonTone, string> = {
  solid: "bg-accent text-on-accent shadow-glow hover:bg-accent-pressed focus-visible:outline-accent-text",
  outline: "bg-surface text-ink shadow-raised hover:bg-paper focus-visible:outline-ink",
  ghost: "text-ink hover:bg-sunken focus-visible:outline-ink",
};

function buttonClass(tone: ButtonTone = "solid", size: "md" | "lg" = "md") {
  const sizing = size === "lg" ? "min-h-13 px-7 text-subheading" : "min-h-11 px-5 text-ui";
  return `press inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${sizing} ${tones[tone]}`;
}

export function ButtonLink({
  tone = "solid",
  size = "md",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { tone?: ButtonTone; size?: "md" | "lg" }) {
  return <Link {...props} className={`${buttonClass(tone, size)} ${className}`} />;
}
