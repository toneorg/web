"use client";
// Eventos de produto das páginas públicas. Nunca o que foi digitado nos formulários.
import posthog from "posthog-js";

export type WebEvent = "pilot_requested" | "pilot_failed";
type Value = string | number | boolean | null;

export function track(event: WebEvent, properties: Record<string, Value> = {}) {
  try {
    posthog.capture(event, { surface: "web", ...properties });
  } catch {
    // Analytics nunca quebram a página.
  }
}
