"use client";
// Starts the tasteskill kit on the home page (public/assets) once React has taken over the server's markup.
// The kit's scripts add and change elements (the moments, the pause buttons, the menu sheet); run before
// hydration, those changes would not match what React expects and React would draw the page again without
// them. Each module waits for the one before it, in the order the kit's starter.html loads them.
// It also sends the demo request's two events (docs/analytics.md): the kit's system.js sends the form and
// writes the result in its status line, so the result is read from there. Never the name or the e-mail.
import { useEffect } from "react";
import { track } from "@/lib/analytics";

const KIT = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js", "/assets/diagrams/mount.js"];

function load(src: string) {
  return new Promise<void>((resolve) => {
    const script = document.createElement("script");
    script.type = "module";
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => resolve(); // a missing part never stops the rest
    document.body.append(script);
  });
}

function trackDemoRequests() {
  const form = document.querySelector<HTMLFormElement>("form[data-endpoint]");
  const status = form?.querySelector<HTMLElement>("[data-form-status]");
  if (!form || !status) return () => {};
  let sent: Record<string, string> | null = null;
  const onSubmit = () => {
    const data = new FormData(form);
    sent = { platform: String(data.get("platform") ?? ""), traffic: String(data.get("traffic") ?? "") };
  };
  const watch = new MutationObserver(() => {
    if (!sent) return;
    const text = status.textContent?.trim();
    if (text === form.dataset.sent) track("pilot_requested", sent);
    else if (text === form.dataset.failed) track("pilot_failed", {});
    else return;
    sent = null;
  });
  form.addEventListener("submit", onSubmit, { capture: true });
  watch.observe(status, { childList: true, characterData: true, subtree: true });
  return () => {
    form.removeEventListener("submit", onSubmit, { capture: true });
    watch.disconnect();
  };
}

export function KitScripts() {
  useEffect(() => {
    // Once a page load: a remount in development must not start the kit twice.
    if (!document.documentElement.dataset.kit) {
      document.documentElement.dataset.kit = "on";
      (async () => {
        for (const src of KIT) await load(src);
      })();
    }
    return trackDemoRequests();
  }, []);
  return null;
}
