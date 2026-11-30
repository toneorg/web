// The turn goes on on the server without the page (ADR 0003 of toneorg/server): Parar asks the
// server to stop it, and a page that comes back follows it again or reads what it left.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AgentEvent, TurnStatus } from "../src/tone/shared";

vi.mock("posthog-js", () => ({ default: { capture: () => undefined, get_property: () => undefined } }));
const { api, attachTurn, forgetCached } = await import("../src/conversas/api");
const { replaceSession, resumeTurn } = await import("../src/conversas/turn-resume");
const { upstreamPath } = await import("../src/lib/tone-bff");

const fetchMock = vi.fn();
beforeEach(() => {
  forgetCached();
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
});
afterEach(() => vi.unstubAllGlobals());

const sse = (events: AgentEvent[]) =>
  new Response(events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`).join(""), {
    status: 200,
    headers: { "content-type": "text/event-stream" },
  });

describe("Parar", () => {
  it("asks the server to stop the session's turn", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ stopped: true }));
    expect(await api.stopTurn("s1")).toEqual({ stopped: true });
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/tone/sessions/s1/turn/stop");
    expect(init.method).toBe("POST");
    expect((init.headers as Record<string, string>)["x-tone-web"]).toBe("1");
  });

  it("goes through the BFF, with the turn's status and its stream", () => {
    expect(upstreamPath(["sessions", "s1", "turn"])).toBe("/api/sessions/s1/turn");
    expect(upstreamPath(["sessions", "s1", "turn", "stop"])).toBe("/api/sessions/s1/turn/stop");
    expect(upstreamPath(["sessions", "s1", "turn", "stream"])).toBe("/api/sessions/s1/turn/stream");
    expect(upstreamPath(["sessions", "s1", "turn", "other"])).toBeNull();
  });
});

describe("following a turn again", () => {
  it("reads the turn's status", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ state: "running", startedAt: "2026-11-29T12:00:00.000Z" }));
    expect(await api.turnStatus("s1")).toEqual({ state: "running", startedAt: "2026-11-29T12:00:00.000Z" });
    expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/tone/sessions/s1/turn");
  });

  it("replays the running turn's events from the start", async () => {
    fetchMock.mockResolvedValueOnce(
      sse([
        { type: "status", text: "Lendo o seu pedido", step: "understand" },
        { type: "text", delta: "Achei três relógios." },
        { type: "done", costUsd: 0.001, spentTodayUsd: 0.01 },
      ]),
    );
    const seen: string[] = [];
    await attachTurn("s1", (event) => seen.push(event.type), new AbortController().signal);
    expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/tone/sessions/s1/turn/stream");
    expect(seen).toEqual(["status", "text", "done"]);
  });

  it("says when there was no turn to follow, or it ended without an answer", async () => {
    fetchMock.mockResolvedValueOnce(Response.json({ error: "Não há resposta em andamento nesta conversa." }, { status: 404 }));
    await expect(attachTurn("s1", () => undefined, new AbortController().signal)).rejects.toMatchObject({ status: 404 });
    // Stopped by Parar in another tab: the stream ends with no `done`.
    fetchMock.mockResolvedValueOnce(sse([{ type: "status", text: "Lendo o seu pedido" }]));
    await expect(attachTurn("s1", () => undefined, new AbortController().signal)).rejects.toMatchObject({ status: 0 });
  });

  function deps(status: TurnStatus) {
    const calls: string[] = [];
    return {
      calls,
      deps: {
        status: async () => status,
        refresh: async (session: string) => void calls.push(`refresh ${session}`),
        attach: async (session: string) => void calls.push(`attach ${session}`),
      },
    };
  }

  it("follows the turn that still runs: drops the half-drawn turn, replays it, then reads the saved answer", async () => {
    const { calls, deps: running } = deps({ state: "running", startedAt: "2026-11-29T12:00:00.000Z" });
    expect(await resumeTurn(running, "s1", false)).toBe("attached");
    expect(calls).toEqual(["refresh s1", "attach s1", "refresh s1"]);
  });

  it("reads the answer a finished turn left only when the screen may have missed it", async () => {
    const quiet = deps({ state: "idle" });
    expect(await resumeTurn(quiet.deps, "s1", false)).toBe("idle");
    expect(quiet.calls).toEqual([]);
    const missed = deps({ state: "idle" });
    expect(await resumeTurn(missed.deps, "s1", true)).toBe("refreshed");
    expect(missed.calls).toEqual(["refresh s1"]);
  });

  it("puts the session read again where it was in the chat", () => {
    const line = (id: string, session: string) => ({ id, session });
    const list = [line("a1", "a"), line("b1", "b"), line("b2", "b"), line("c1", "c")];
    expect(replaceSession(list, "b", [line("b1", "b"), line("b2", "b"), line("b3", "b")]).map((item) => item.id)).toEqual([
      "a1",
      "b1",
      "b2",
      "b3",
      "c1",
    ]);
    expect(replaceSession(list, "d", [line("d1", "d")]).map((item) => item.id)).toEqual(["a1", "b1", "b2", "c1", "d1"]);
  });
});
