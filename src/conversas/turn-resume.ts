// The turn goes on on the server when the page loses its stream (ADR 0003 of toneorg/server): a
// hidden tab, a phone that slept, a dropped connection. Only Parar stops it. When the page comes
// back, it asks whether the turn still runs and follows it again, or reads the answer it left.
import type { TurnStatus } from "@/tone/shared";

export interface ResumeDeps {
  status: (session: string) => Promise<TurnStatus>;
  /** Reads the session again from the server, in place of what the screen has of it. */
  refresh: (session: string) => Promise<void>;
  /** Follows the running turn's stream: its events again from the start, then the live ones. */
  attach: (session: string) => Promise<void>;
}

/**
 * Picks the session's turn back up. `stale` says the screen may miss an answer (its stream broke):
 * then the session is read again even when nothing runs any more.
 */
export async function resumeTurn(
  deps: ResumeDeps,
  session: string,
  stale: boolean,
): Promise<"attached" | "refreshed" | "idle"> {
  const status = await deps.status(session);
  if (status.state === "running") {
    // What the lost stream left half drawn goes; the replay draws the whole turn again.
    await deps.refresh(session);
    await deps.attach(session);
    // The saved answer, also when the turn ended between the reading and the replay.
    await deps.refresh(session);
    return "attached";
  }
  if (!stale) return "idle";
  await deps.refresh(session);
  return "refreshed";
}

/** The list with one session's lines swapped for `fresh`, where that session was (or at the end). */
export function replaceSession<T extends { session: string }>(list: T[], session: string, fresh: T[]): T[] {
  const at = list.findIndex((item) => item.session === session);
  const rest = list.filter((item) => item.session !== session);
  // Nothing of the session comes before its first line, so `at` is also its place in `rest`.
  return at < 0 ? [...rest, ...fresh] : [...rest.slice(0, at), ...fresh, ...rest.slice(at)];
}
