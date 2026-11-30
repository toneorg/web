"use client";
// T06, redrawn on 15/11/2026 as a messaging app: the person talks to the tone in ONE chat, the
// way they would with someone on their phone. The chat is the person's sessions one after the
// other (timeline.ts), with the older ones read as they scroll up; after a pause, the next
// message opens a new session under the hood. Panels have no conversation of their own
// (20/11/2026): their readings live on the panel's page, never here. The agent researches through
// the server; a product opens in a new tab only when the person clicks it.
import Link from "next/link";
import {
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnswerRating, type AnswerRatingChange, type AnswerRatingDetail, PickedProductBar, ProductVideos, ReviewSynthesisCard } from "@/tone/genui";
import {
  storePreferenceCategory,
  type AgentEvent,
  type AnswerRatingValue,
  type ChatSession,
  MEDIA_COMPONENT,
  mediaQuery,
  reviewSearchQuery,
  PHOTO_FINDS_COMPONENT,
  PhotoFinds,
  matchRanges,
  type Me,
  type PickedProduct,
  ProductMedia,
  type ResearchRunState,
  reduceResearchRuns,
  type ReviewRunState,
  type TranscriptItem,
  type TurnInput,
  type ReplyTo,
  type ResearchContext,
} from "@/tone/shared";
import { splitAnswer } from "@/tone/shared/genui";
import { since, track } from "./analytics";
import { ApiError, api, attachTurn, peek, rateAnswer, streamTurn } from "./api";
import { replaceSession, resumeTurn } from "./turn-resume";
import { savedFrameCode } from "./frames";
import { Program, type ProgramHost, STORE_HOSTS, storeHostsOf } from "./Program";
import { takeChatPicked } from "./picked-handoff";
import { PhotoFindsCard } from "./PhotoFinds";
import { imageOf, PHOTO_QUESTION, PhotoPicker, PhotoReference, SentPhoto, usePhoto } from "./PhotoReference";
import { type Activity, ActivitySummary, applyStatus, endActivity, LiveActivity, newActivity, ResearchRunSummary, startWriting, worthKeeping } from "./Activity";
import { MessageMenu, messageMenuHandlers } from "./MessageMenu";
import { ChosenStores, StoreOptions, UserMessage } from "./StoreMention";
import { filterStores, type Mention, mentionAt, pickStore } from "./store-mention";
import { SignIn } from "./SignIn";
import { type ChatTarget, dayLabel, dayStarts, lineKey, startsNewSession } from "./timeline";
import { outlineButton } from "./ui";
import { StorePreferencesSheet } from "./StorePreferences";
import { WELCOME_FIRST } from "./welcome";
import { foundOfferUrls, researchContexts } from "./research-context";

/** Where a line belongs and when it was said. `old`: read from the server, not said in this visit. */
type Line = { id: string; session: string; at?: string; old?: true };
export type Item = Line &
  (
    /** `stores`: the stores picked with @ for this message, drawn with it. */
    /** `replyTo`: the message it answers, drawn above it. `messageId`: the stored message, for Responder. */
    /** `photoId`: the photo that went with it (busca por foto), drawn with it. */
    | { kind: "user"; text: string; stores?: string[]; replyTo?: ReplyTo; messageId?: string; photoId?: string }
    /** `turn` is the turn it answers, for the thumbs under it; the greeting has none. */
    | {
        kind: "assistant";
        text: string;
        streaming?: boolean;
        turn?: number;
        rating?: AnswerRatingValue | null;
        messageId?: string;
        /** The activity of the turn it answers, live: where its "Usei" comes from. */
        activityId?: string;
      }
    /** `saved`: read back from the conversation, so it is not announced again as it loads. */
    /** `memories`: what one answer saved about the person, drawn as one line (21/11/2026). */
    /** `tapped`: an answer tapped on a card, reopened; it starts a turn as a message does. */
    | {
        kind: "notice";
        text: string;
        error?: boolean;
        saved?: boolean;
        tapped?: true;
        memories?: { key: string; value: string }[];
      }
    /** A frame saved in an old conversation, drawn by the same components as an answer. */
    | { kind: "frame"; code: string }
    | { kind: "research"; run: ResearchRunState }
    /** What the tone did in a turn of this visit: live while it runs, one folded line after. */
    | { kind: "activity"; activity: Activity }
    /** TikToks of a product, asked for from the picked product above the composer. */
    | { kind: "media"; media: ProductMedia }
    /** Busca por foto: the products found in the photo of a message ("Na foto"). */
    | { kind: "photo_finds"; finds: PhotoFinds }
    /** Síntese de reviews: a run that ends apart from the turn, so the research never waits for it. */
    | { kind: "reviews"; run: ReviewRunState }
  );

/** Something the frame asks the chat to send: the tour's example, or the welcome conversation. */
export type Outbox = { id: number; kind: "message"; text: string } | { id: number; kind: "welcome" };

/** Puts each review run in its place in the conversation, or at the end when it is new. */
function placeReviews(list: Item[], runs: ReviewRunState[], session: string): Item[] {
  let next = list;
  for (const run of runs) {
    const id = `reviews-${run.runId}`;
    const current = next.find((entry) => entry.id === id);
    const item: Item = { id, kind: "reviews", run, session: current?.session ?? session, ...(current?.old ? { old: true as const } : {}) };
    next = current ? next.map((entry) => (entry.id === id ? item : entry)) : [...next, item];
  }
  return next;
}

let counter = 0;
const uid = () => `w${Date.now().toString(36)}${(++counter).toString(36)}`;

/**
 * One line of a saved conversation as this page draws it. With `index`, its key is its place in the
 * session's transcript (`lineKey`), which is what a search result points at.
 */
/** A click on Parar this soon after sending is the second click of a double click on Enviar. */
const STOP_GRACE_MS = 700;

/** The words of a message as the person reads them: an answer without its component blocks. */
function messageText(item: Extract<Item, { kind: "user" | "assistant" }>): string {
  if (item.kind === "user") return item.text;
  return splitAnswer(item.text)
    .flatMap((part) => (part.kind === "text" ? [part.text] : []))
    .join("\n\n")
    .trim();
}

/** Whether a line has the words of a search, as the server matched them (`visibleText`). */
function saysQuery(item: Item, target: ChatTarget): boolean {
  const query = target.query ?? "";
  const text =
    item.kind === "user" || item.kind === "assistant"
      ? target.role === item.kind
        ? messageText(item)
        : ""
      : item.kind === "media" && target.role === "assistant"
        ? `Vídeos de ${item.media.query}`
        : "";
  return Boolean(text) && matchRanges(text, query).length > 0;
}

export function itemsOf(item: TranscriptItem, session = "", index?: number): Item[] {
  const line = { id: index === undefined ? uid() : lineKey(session, index), session, old: true as const, ...(item.at ? { at: item.at } : {}) };
  // A tapped answer is not a message of the person (21/11/2026): reopened, its card has forgotten
  // the answer, so it stays as a quiet line instead of a bubble.
  if (item.kind === "user" && item.tapped)
    return [{ ...line, kind: "notice", saved: true, tapped: true, text: `Você respondeu: ${item.text}` }];
  if (item.kind === "user")
    return [
      {
        ...line,
        kind: "user",
        text: item.text,
        ...(item.stores?.length ? { stores: item.stores } : {}),
        ...(item.replyTo ? { replyTo: item.replyTo } : {}),
        ...(item.messageId ? { messageId: item.messageId } : {}),
        ...(item.photoId ? { photoId: item.photoId } : {}),
      },
    ];
  // Why a message was left without an answer (the model failed, the balance ran out).
  if (item.kind === "notice") return [{ ...line, kind: "notice", error: true, saved: true, text: item.text }];
  if (item.kind === "assistant")
    return [
      {
        ...line,
        kind: "assistant",
        text: item.text,
        turn: item.turn,
        rating: item.rating ?? null,
        ...(item.messageId ? { messageId: item.messageId } : {}),
      },
    ];
  const media = item.component.name === MEDIA_COMPONENT ? ProductMedia.safeParse(item.component.props) : null;
  if (media?.success) return [{ ...line, kind: "media", media: media.data }];
  const finds = item.component.name === PHOTO_FINDS_COMPONENT ? PhotoFinds.safeParse(item.component.props) : null;
  if (finds?.success) return [{ ...line, kind: "photo_finds", finds: finds.data }];
  const code = savedFrameCode(item.component);
  return code ? [{ ...line, kind: "frame", code }] : [];
}

/**
 * The live "Na foto" card goes right after the message that brought the photo, where the reopened
 * conversation draws it, not after the activity line that started before it arrived.
 */
export function afterItsMessage(list: Item[], card: Item): Item[] {
  const at = list.findLastIndex((item) => item.kind === "user" && item.session === card.session);
  return at < 0 ? [...list, card] : [...list.slice(0, at + 1), card, ...list.slice(at + 1)];
}

/** Everything one session shows: its lines, then its research and review cards. */
async function readSession(session: string, strict: boolean): Promise<Item[]> {
  const soft = <T,>(promise: Promise<T[]>) => (strict ? promise : promise.catch(() => [] as T[]));
  const [transcript, runs, reviews] = await Promise.all([
    api.transcript(session),
    soft(api.researchRuns(session)),
    api.reviewRuns(session).catch(() => []),
  ]);
  return [
    ...transcript.flatMap((line, index) => itemsOf(line, session, index)),
    ...runs.map((run): Item => ({ id: `run-${run.runId}`, kind: "research", run, session, old: true })),
    ...reviews.map((run): Item => ({ id: `reviews-${run.runId}`, kind: "reviews", run, session, old: true })),
  ];
}

/** Several sessions (newest first in `sessions`), in the order they were said. */
async function readSessions(sessions: ChatSession[]): Promise<Item[]> {
  const parts = await Promise.all([...sessions].reverse().map((session) => readSession(session.id, false)));
  return parts.flat();
}

/** How many lines the chat wants on screen at first; older sessions come as the person scrolls up. */
const FIRST_LINES = 16;
const FIRST_SESSIONS = 3;

/**
 * To the end of the page at once. The html scrolls smoothly (globals.css), and a chat that opens
 * must already be on its newest message, not animate down from the top. The end of the document,
 * not the last line, so the last line sits above the sticky composer instead of under it.
 */
const toEnd = () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });

const bubble = "whitespace-pre-wrap rounded-panel px-4 py-2.5 text-body [overflow-wrap:anywhere]";
/** A bubble's width: up to most of the column, never the whole of a wide one. */
const bubbleWidth = "w-fit max-w-[min(88%,38rem)]";

function SendIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <rect x="7" y="7" width="10" height="10" rx="2" />
    </svg>
  );
}

export function Conversation(props: {
  /** The single chat: the account, read by the frame around it. */
  me?: Me | null;
  /** The single chat: where to go (a search result, an old link), and the answer once there. */
  target?: ChatTarget | null;
  onArrived?: (found: boolean) => void;
  /** The single chat: a message or the welcome conversation to start, sent once. */
  outbox?: Outbox | null;
  onOutboxSent?: () => void;
  /** The single chat with nothing in it yet: what the tone says first. */
  empty?: ReactNode;
  /** The single chat: the session ended while the page was open. */
  onExpired?: () => void;
}) {
  // The session new messages go to: the newest one, until a pause asks for a new one (`ensureSession`).
  const live = useRef<{ id: string; lastAt: string } | null>(null);
  const [liveId, setLiveId] = useState<string | null>(null);
  /** The sessions of the single chat, newest first, and how many of them (from the newest) are drawn. */
  const [sessions, setSessions] = useState<ChatSession[] | null>(null);
  const [loaded, setLoaded] = useState(0);
  const [older, setOlder] = useState<"idle" | "loading" | "failed">("idle");

  const [items, setItems] = useState<Item[]>([]);
  // The "Usei" of each answer, worked out once per change of the list (not per streamed word).
  const contexts = useMemo(() => researchContexts(items), [items]);
  const foundUrls = useMemo(() => foundOfferUrls(items), [items]);
  const [state, setState] = useState<"loading" | "ready" | "missing" | "expired" | "error">("loading");
  const [draft, setDraft] = useState("");
  // "@" opens the store list; the stores picked limit this message's search.
  const [chosenStores, setChosenStores] = useState<string[]>([]);
  const [mention, setMention] = useState<Mention | null>(null);
  const [activeStore, setActiveStore] = useState(0);
  const box = useRef<HTMLTextAreaElement>(null);
  // The frame (account and panels) draws at once from the last copy while the conversation loads.
  const [ownMe] = useState<Me | null>(() => peek<Me>("me") ?? null);
  const me = props.me ?? ownMe;
  const [busy, setBusy] = useState(false);
  /** `busy` as it is now, for what resolves after the click (the memory changed, then the search). */
  const busyNow = useRef(busy);
  useEffect(() => {
    busyNow.current = busy;
  }, [busy]);
  /** The product picked from a component: it goes with every message until the person lets it go. */
  const [picked, setPicked] = useState<PickedProduct | null>(null);
  /** The message the next one answers ("Responder" in a message's menu), shown above the composer. */
  const [reply, setReply] = useState<ReplyTo | null>(null);
  /** The menu of a message (right click, long press): which message, and where. */
  const [menuFor, setMenuFor] = useState<{ id: string; at: { x: number; y: number } } | null>(null);
  /** "Copiado" for a moment after Copiar, said to the screen reader too. */
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);
  // "Perguntar" on a panel's page brings the product along, once.
  useEffect(() => {
    const brought = takeChatPicked();
    if (brought) setPicked(brought);
  }, []);
  const controller = useRef<AbortController | null>(null);
  /** The session of the turn this page follows now, for Parar. */
  const turnSession = useRef<string | null>(null);
  /** Sessions whose stream broke before the end: the screen may miss their answer. */
  const stale = useRef(new Set<string>());
  /** `resume`, for the turn that loses its stream (declared before it). */
  const resumeRef = useRef<(session: string, quiet: boolean) => Promise<void>>(async () => {});
  /** A resume asking the server, so two never follow the same turn at once. */
  const resuming = useRef(false);
  /** The chat left the screen: nothing starts following a turn any more. */
  const unmounted = useRef(false);
  /** Parar on its way to the server: the next message waits for it. */
  const stopping = useRef<Promise<unknown> | null>(null);
  // When the running turn started: Parar takes the place of Enviar under the pointer, and on 16/11/2026
  // a double click on Enviar stopped the turn 160 ms after it began (the person sent it again).
  const turnStartedAt = useRef(0);
  const bottom = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);

  // The latest handler, so the callbacks below keep their identity across renders.
  const onExpired = useRef(props.onExpired);
  useEffect(() => {
    onExpired.current = props.onExpired;
  }, [props.onExpired]);
  const expired = useCallback(() => {
    if (onExpired.current) onExpired.current();
    else setState("expired");
  }, []);
  const liveRef = useCallback((value: { id: string; lastAt: string } | null) => {
    live.current = value;
    setLiveId(value?.id ?? null);
  }, []);

  /**
   * The session a new message goes to. In the single chat, after SESSION_GAP_MS without a message
   * (or when there is none yet) a new one opens, silently: the person sees the same chat going on.
   */
  const ensureSession = useCallback(async (): Promise<string> => {
    const current = live.current;
    const now = new Date().toISOString();
    if (current && !startsNewSession(current.lastAt)) {
      if (current) current.lastAt = now;
      return current?.id ?? "";
    }
    const { sessionId } = await api.silentSession();
    track("chat_session_started", {
      after_hours: current ? Math.round((Date.now() - Date.parse(current.lastAt)) / 3_600_000) : null,
    });
    live.current = { id: sessionId, lastAt: now };
    setLiveId(sessionId);
    setSessions((list) => [{ id: sessionId, onboarding: false, startedAt: now, lastAt: now, messages: 0 }, ...(list ?? [])]);
    setLoaded((count) => count + 1);
    return sessionId;
  }, []);
  const photo = usePhoto(ensureSession);

  // Each change of `round` loads the conversation again (after signing in, retrying).
  const [round, setRound] = useState(0);
  const load = () => setRound((value) => value + 1);
  useEffect(() => {
    let live = true;
    const fail = (error: unknown) => {
      if (!live) return;
      const status = error instanceof ApiError ? error.status : 0;
      if (status === 401) expired();
      setState(status === 401 ? "expired" : status === 404 ? "missing" : "error");
    };
    {
      api
        .chatSessions()
        .then(async (list) => {
          // The newest sessions, read at the same time (they were asked for as the page opened, see
          // prefetchChat); the rest as the person scrolls up.
          const first = list.slice(0, FIRST_SESSIONS);
          const parts = await Promise.all(first.map((session) => readSession(session.id, false)));
          let count = 0;
          let lines: Item[] = [];
          // As many as the screen needs, newest first: a long last session is enough on its own.
          for (const part of parts) {
            if (count > 0 && lines.length >= FIRST_LINES) break;
            lines = [...part, ...lines];
            count++;
          }
          return { list, count, lines };
        })
        .then(({ list, count, lines }) => {
          if (!live) return;
          const newest = list[0];
          liveRef(newest ? { id: newest.id, lastAt: newest.lastAt } : null);
          setSessions(list);
          setLoaded(count);
          // A messaging app opens on its newest message, whatever the browser remembered of the scroll.
          window.history.scrollRestoration = "manual";
          toEndNext.current = true;
          setItems(lines);
          setState("ready");
          track("chat_history_loaded", { sessions: list.length, lines: lines.length });
        })
        .catch(fail);
    }
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round]);
  /** Where the first line on screen was before older lines came in above it, to keep it in place. */
  const anchor = useRef<{ id: string; top: number } | null>(null);
  const loadOlder = useCallback(async () => {
    if (!sessions || older === "loading" || loaded >= sessions.length) return;
    setOlder("loading");
    try {
      const lines = await readSessions(sessions.slice(loaded, loaded + 1));
      const first = document.querySelector<HTMLElement>("[data-line]");
      anchor.current = first ? { id: first.dataset.line ?? "", top: first.getBoundingClientRect().top } : null;
      setItems((list) => [...lines, ...list]);
      setLoaded((count) => count + 1);
      setOlder("idle");
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) expired();
      setOlder("failed");
    }
  }, [sessions, loaded, older, expired]);
  useLayoutEffect(() => {
    const kept = anchor.current;
    if (!kept) return;
    anchor.current = null;
    const element = document.querySelector<HTMLElement>(`[data-line="${CSS.escape(kept.id)}"]`);
    if (element) window.scrollBy(0, element.getBoundingClientRect().top - kept.top);
  }, [items]);
  // The top of the chat in view (with some room) reads the session before.
  const hasOlder = Boolean(sessions && loaded < sessions.length);
  useEffect(() => {
    const element = top.current;
    if (!element || !hasOlder || state !== "ready" || older !== "idle") return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) void loadOlder();
    }, { rootMargin: "600px 0px 0px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [hasOlder, state, older, loadOlder]);

  // The single chat goes to a line (a search result, an old link): its session is read first,
  // with every session after it, then the line is scrolled to, marked and focused.
  const [found, setFound] = useState<string | null>(null);
  const [storesOpen, setStoresOpen] = useState(false);
  const openStores = useCallback(() => {
    track("store_preferences_opened");
    setStoresOpen(true);
  }, []);
  const { target, onArrived } = props;
  useEffect(() => {
    if (!target || !sessions || state !== "ready") return;
    const position = sessions.findIndex((session) => session.id === target.sessionId);
    if (position < 0) {
      onArrived?.(false);
      return;
    }
    if (position >= loaded) {
      let live = true;
      readSessions(sessions.slice(loaded, position + 1))
        .then((lines) => {
          if (!live) return;
          setItems((list) => [...lines, ...list]);
          setLoaded(position + 1);
        })
        .catch(() => live && onArrived?.(false));
      return () => {
        live = false;
      };
    }
    const key = target.index === undefined ? null : lineKey(target.sessionId, target.index);
    // A line drawn live in this visit has no saved key yet (25/11/2026: the videos card shown a
    // minute before was "Não achei essa mensagem"): the newest line of the session with the words.
    const line =
      items.find((item) => (key ? item.id === key : item.session === target.sessionId)) ??
      (target.query ? items.findLast((item) => item.session === target.sessionId && saysQuery(item, target)) : undefined);
    if (!line) {
      onArrived?.(false);
      return;
    }
    const frame = requestAnimationFrame(() => {
      const element = document.querySelector<HTMLElement>(`[data-line="${CSS.escape(line.id)}"]`);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      element?.scrollIntoView({ block: "center", behavior: reduce ? "instant" : "smooth" });
      element?.focus({ preventScroll: true });
      setFound(line.id);
      onArrived?.(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [target, sessions, loaded, items, state, onArrived]);
  useEffect(() => {
    if (!found) return;
    const timer = window.setTimeout(() => setFound(null), 2400);
    return () => window.clearTimeout(timer);
  }, [found]);


  // The page never scrolls by itself: no following an answer as it streams, no keeping the bottom
  // as cards grow, and since 25/11/2026 ("precisa tirar isso completamente") no jump when the
  // person sends or taps an answer either. It opens on the newest message, once, like a messaging
  // app; after that only the person (or a search result she opened) moves it.
  const toEndNext = useRef(true);
  useLayoutEffect(() => {
    if (!toEndNext.current || state !== "ready") return;
    toEndNext.current = false;
    toEnd();
  }, [items, state]);

  const fold = useCallback(
    (event: Extract<AgentEvent, { type: "progress" | "research_result" }>, session: string, activityId?: string) =>
      setItems((list) => {
        const runId = event.type === "progress" ? event.progress.runId : event.result.id;
        // A run of the turn going on is drawn inside its activity, not as a card of its own.
        const host = activityId ? list.find((item) => item.id === activityId && item.kind === "activity") : undefined;
        if (host && host.kind === "activity") {
          const current = host.activity.runs[runId];
          const before = current ? { [runId]: current } : {};
          const after = reduceResearchRuns(before, event, session);
          const run = after[runId];
          if (after === before || !run) return list;
          return list.map((item) =>
            item.id === activityId && item.kind === "activity"
              ? { ...item, activity: { ...item.activity, runs: { ...item.activity.runs, [runId]: run } } }
              : item,
          );
        }
        const index = list.findIndex((item) => item.kind === "research" && item.run.runId === runId);
        const current = index >= 0 ? (list[index] as Extract<Item, { kind: "research" }>).run : undefined;
        const before = current ? { [runId]: current } : {};
        const after = reduceResearchRuns(before, event, session);
        const run = after[runId];
        if (after === before || !run) return list;
        if (index < 0) return [...list, { id: `run-${runId}`, kind: "research", run, session }];
        return list.map((item, at) => (at === index ? { ...item, kind: "research" as const, run } : item));
      }),
    [],
  );

  /** Reads one session again from the server and puts it in place of what the screen has of it. */
  const refreshSession = useCallback(async (session: string) => {
    const fresh = await readSession(session, false);
    stale.current.delete(session);
    setItems((list) => replaceSession(list, session, fresh));
  }, []);

  /**
   * Sends `input` as a turn of `session` and draws its events as they come. With no input, follows
   * the turn already running there again (the page lost its stream, or opened in the middle of it).
   */
  const runTurn = useCallback(
    async (input: TurnInput | null, session: string) => {
      const abort = new AbortController();
      controller.current = abort;
      turnSession.current = session;
      // The stream broke but the turn may go on on the server: picked up again after the cleanup.
      let lost = false;
      // The stream opened: a break after this leaves the turn going on without the page.
      let opened = false;
      turnStartedAt.current = performance.now();
      setBusy(true);
      let assistant: string | null = null;
      const started = performance.now();
      const at = () => new Date().toISOString();
      // The live line of this turn: what the tone is doing now, folded into one line at the end.
      const activityId = uid();
      // What this turn saved about the person: one line, not one per note (21/11/2026).
      const notesId = uid();
      const alter = (change: (activity: Activity) => Activity) =>
        setItems((list) =>
          list.map((item) => (item.id === activityId && item.kind === "activity" ? { ...item, activity: change(item.activity) } : item)),
        );
      setItems((list) => [...list, { id: activityId, session, at: at(), kind: "activity", activity: newActivity(Date.now()) }]);
      // What the turn showed, for the analytics: counts and kinds only, never the text.
      const shown = { firstTextMs: null as number | null, components: 0, research: 0, memories: 0, errorCode: null as string | null };
      const onEvent = (event: AgentEvent) => {
        opened = true;
        switch (event.type) {
          case "status":
            alter((activity) => applyStatus(activity, event, Date.now()));
            break;
          case "text": {
            if (shown.firstTextMs === null) shown.firstTextMs = since(started);
            if (event.delta.trim()) alter((activity) => startWriting(activity, Date.now()));
            if (!assistant) {
              const id = uid();
              assistant = id;
              setItems((list) => [...list, { id, session, at: at(), kind: "assistant", text: event.delta, streaming: true, activityId }]);
            } else {
              const id = assistant;
              setItems((list) =>
                list.map((item) => (item.id === id && item.kind === "assistant" ? { ...item, text: item.text + event.delta } : item)),
              );
            }
            break;
          }
          case "progress":
          case "research_result":
            if (event.type === "research_result") shown.research += 1;
            fold(event, session, activityId);
            break;
          case "photo_finds":
            setItems((list) => afterItsMessage(list, { id: uid(), session, at: at(), kind: "photo_finds", finds: event.finds }));
            break;
          case "memory_saved": {
            shown.memories += 1;
            const note = { key: event.key, value: event.value };
            setItems((list) => {
              const notes = list.find((item) => item.id === notesId && item.kind === "notice");
              if (!notes || notes.kind !== "notice")
                return [...list, { id: notesId, session, at: at(), kind: "notice", text: "", memories: [note] }];
              if (notes.memories?.some((saved) => saved.key === note.key && saved.value === note.value)) return list;
              return list.map((item) =>
                item.id === notesId && item.kind === "notice" ? { ...item, memories: [...(item.memories ?? []), note] } : item,
              );
            });
            break;
          }
          case "research_context":
            alter((activity) => {
              const run = activity.runs[event.runId];
              return run ? { ...activity, runs: { ...activity.runs, [event.runId]: { ...run, context: event.context } } } : activity;
            });
            break;
          case "done": {
            const { turn } = event;
            const id = assistant;
            if (turn && id)
              setItems((list) => list.map((item) => (item.id === id && item.kind === "assistant" ? { ...item, turn } : item)));
            break;
          }
          case "error":
            shown.errorCode = event.code ?? "error";
            setItems((list) => [
              ...list,
              {
                id: uid(),
                session,
                at: at(),
                kind: "notice",
                error: true,
                text:
                  event.code === "budget_exceeded"
                    ? `${event.message} As conversas e resultados anteriores continuam aqui.`
                    : event.message,
              },
            ]);
            break;
          default:
            break;
        }
      };
      // What kind of turn, for the analytics: following one again is "resume".
      const kind = input?.type ?? "resume";
      try {
        // A message sent right after Parar waits for the server to stop the turn before (no 409).
        if (input && stopping.current) await stopping.current;
        if (input) await streamTurn(session, input, onEvent, abort.signal);
        else await attachTurn(session, onEvent, abort.signal);
        const props = {
          input: kind,
          duration_ms: since(started),
          // A replay draws at once what was said before: its first text says nothing.
          first_text_ms: input ? shown.firstTextMs : null,
          research_results: shown.research,
          memories_saved: shown.memories,
        };
        if (shown.errorCode) track("conversation_turn_failed", { ...props, reason: shown.errorCode });
        else if (!input) track("conversation_turn_resumed", props);
        else track("conversation_turn_completed", props);
      } catch (error) {
        const status = error instanceof ApiError ? error.status : null;
        // The turn ended between the question and the stream: nothing failed, its answer is saved.
        const nothingToFollow = !input && status === 404;
        if (abort.signal.aborted) track("conversation_turn_stopped", { input: kind, duration_ms: since(started) });
        else if (!nothingToFollow) track("conversation_turn_failed", { input: kind, duration_ms: since(started), reason: "connection", status });
        const notice = (text: string) =>
          setItems((list) => [...list, { id: uid(), session, at: at(), kind: "notice", error: true, text }]);
        if (abort.signal.aborted) {
          // Parar: nothing to say, the notice is already there.
        } else if (status === 401) expired();
        // The stream broke after it opened: the turn goes on on the server without it.
        else if (opened || nothingToFollow) lost = true;
        else if (status === 409 && error instanceof Error) {
          // Another tab is still answering in this session: the message was not sent, it goes back to the field.
          notice(error.message);
          if (input?.type === "message") setDraft((draft) => draft || input.text);
        } else notice("Perdi a conexão com a tone. O que já chegou continua aqui; tente de novo.");
      } finally {
        // The turn is over: its activity folds into one line, or leaves when it says nothing new.
        setItems((list) =>
          list.flatMap((item) => {
            if (item.kind === "assistant" && item.streaming) return [{ ...item, streaming: false }];
            if (item.id === activityId && item.kind === "activity") {
              const ended = endActivity(item.activity, Date.now());
              return worthKeeping(ended) ? [{ ...item, activity: ended }] : [];
            }
            return [item];
          }),
        );
        if (controller.current === abort) {
          controller.current = null;
          turnSession.current = null;
        }
        setBusy(false);
        setReviewsSince(Date.now());
        setFollowUpsSince(Date.now());
      }
      // The turn goes on on the server without this stream: a new message follows it again; a turn
      // already followed again only reads what it left.
      if (lost) {
        stale.current.add(session);
        if (input) void resumeRef.current(session, false);
        else void refreshSession(session).catch(() => undefined);
      }
    },
    [fold, expired, refreshSession],
  );

  /**
   * Picks a session's turn back up: follows it again while it runs, or reads the answer it left when
   * the screen may have missed it. `quiet` (the tab came back) says nothing when the server is out of reach.
   */
  const resume = useCallback(
    async (session: string, quiet: boolean) => {
      // One at a time, and never over a turn this page is already following.
      if (controller.current || resuming.current || unmounted.current) return;
      resuming.current = true;
      try {
        await resumeTurn(
          {
            status: api.turnStatus,
            refresh: refreshSession,
            // A message sent while the status was asked for is already followed.
            attach: async (id) => {
              if (!controller.current && !unmounted.current) await runTurn(null, id);
            },
          },
          session,
          stale.current.has(session),
        );
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return expired();
        if (quiet) return;
        setItems((list) => [
          ...list,
          { id: uid(), session, at: new Date().toISOString(), kind: "notice", error: true, text: "Perdi a conexão com a tone. O que já chegou continua aqui; tente de novo." },
        ]);
      } finally {
        resuming.current = false;
      }
    },
    [refreshSession, runTurn, expired],
  );
  useEffect(() => {
    resumeRef.current = resume;
  }, [resume]);
  // Coming back to the tab, or opening the chat while the tone is still answering: follow that turn.
  useEffect(() => {
    if (state !== "ready") return;
    const check = () => {
      const session = live.current?.id;
      if (session && document.visibilityState === "visible") void resume(session, true);
    };
    check();
    document.addEventListener("visibilitychange", check);
    return () => document.removeEventListener("visibilitychange", check);
  }, [state, resume]);
  // Leaving the chat closes the stream it follows; the turn itself goes on on the server.
  useEffect(() => {
    unmounted.current = false;
    return () => {
      unmounted.current = true;
      controller.current?.abort();
    };
  }, []);

  /** A line said now by the person, in `session`. */
  const said = (session: string, text: string, stores: string[] = [], replyTo?: ReplyTo, photoId?: string): Item => ({
    id: uid(),
    session,
    at: new Date().toISOString(),
    kind: "user",
    text,
    ...(stores.length ? { stores } : {}),
    ...(replyTo ? { replyTo } : {}),
    ...(photoId ? { photoId } : {}),
  });
  /** Opening the next session failed: the message stays in the field, and the chat says why. */
  const unopened = (error: unknown) => {
    if (error instanceof ApiError && error.status === 401) return expired();
    setItems((list) => [
      ...list,
      { id: uid(), session: live.current?.id ?? "", at: new Date().toISOString(), kind: "notice", error: true, text: "Não consegui falar com a tone agora. Tente de novo." },
    ]);
  };

  const send = useCallback(
    async (text: string, from?: { photoId: string; session: string }) => {
      // Busca por foto: the photo attached in the composer goes with this message ("Buscar nas lojas"
      // on a card sends its own); with no words, the message is the question a photo asks.
      const attached = from ? null : photo.photo;
      const photoId = from?.photoId ?? attached?.id;
      const trimmed = text.trim() || (photoId ? PHOTO_QUESTION : "");
      if (!trimmed || busy || state !== "ready") return;
      let session: string;
      try {
        // The photo belongs to the session it was sent in: the message goes there too.
        session = from?.session ?? attached?.sessionId ?? (await ensureSession());
      } catch (error) {
        unopened(error);
        return;
      }
      if (attached) photo.sent();
      if (photoId) track("photo_search_started", { from: from ? "card" : "composer" });
      setDraft("");
      const stores = chosenStores;
      setChosenStores([]);
      setMention(null);
      // The picked product goes with this message, then the bar lets it go: the person used it.
      if (picked) setPicked(null);
      const replyTo = reply ?? undefined;
      setReply(null);
      setItems((list) => [...list, said(session, trimmed, stores, replyTo, photoId)]);
      track("conversation_message_sent", {
        with_product: Boolean(picked),
        ...(replyTo ? { reply: replyTo.role } : {}),
        length: trimmed.length,
        turn: items.filter((item) => item.kind === "user" && item.session === session).length + 1,
      });
      await runTurn(
        {
          type: "message",
          text: trimmed,
          ...(photoId ? { photoId } : {}),
          ...(picked ? { product: picked } : {}),
          ...(stores.length ? { stores } : {}),
          ...(replyTo ? { replyTo } : {}),
        },
        session,
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [busy, items, picked, runTurn, state, chosenStores, ensureSession, reply, photo.photo],
  );

  /** "See videos of this product": no model involved, the server searches TikTok and saves the result. */
  const showMedia = async () => {
    if (!picked || busy) return;
    // The person got what they picked it for: the bar goes away (it comes back if the call fails).
    const product = picked;
    setPicked(null);
    setBusy(true);
    try {
      const session = await ensureSession();
      setItems((list) => [...list, said(session, "Ver vídeos deste produto")]);
      track("product_videos_requested");
      const media = await api.media(session, product.title);
      setItems((list) => [...list, { id: uid(), session, at: new Date().toISOString(), kind: "media", media }]);
    } catch (error) {
      track("product_videos_failed", { status: error instanceof ApiError ? error.status : null });
      setPicked((current) => current ?? product);
      if (error instanceof ApiError && error.status === 401) expired();
      else
        setItems((list) => [
          ...list,
          {
            id: uid(),
            session: live.current?.id ?? "",
            kind: "notice",
            error: true,
            text: error instanceof ApiError ? error.message : "Perdi a conexão com a tone. Tente de novo.",
          },
        ]);
    } finally {
      setBusy(false);
    }
  };
  /** "O que dizem os reviews": a button, not a default (04/11/2026), to see how many people want it. */
  const showReviews = async () => {
    if (!picked || busy) return;
    const product = picked;
    setPicked(null);
    try {
      const session = await ensureSession();
      // The message names the product (25/11/2026: "o produto em questão deveria ser mais claro").
      setItems((list) => [...list, said(session, `O que dizem os reviews do ${reviewSearchQuery(mediaQuery(product.title))}?`)]);
      track("product_reviews_requested");
      let store: string | null = null;
      try {
        store = new URL(product.url).hostname.replace(/^www\./, "");
      } catch {
        store = null;
      }
      const run = await api.reviews(session, product.title, {
        imageUrl: product.image,
        url: product.url || null,
        store,
        priceText:
          product.price === null
            ? null
            : product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
      });
      setItems((list) => placeReviews(list, [run], session));
      setReviewsSince(Date.now());
    } catch (error) {
      track("product_reviews_failed", { status: error instanceof ApiError ? error.status : null });
      setPicked((current) => current ?? product);
      if (error instanceof ApiError && error.status === 401) expired();
      else
        setItems((list) => [
          ...list,
          {
            id: uid(),
            session: live.current?.id ?? "",
            kind: "notice",
            error: true,
            text: error instanceof ApiError ? error.message : "Perdi a conexão com a tone. Tente de novo.",
          },
        ]);
    }
  };
  // Síntese de reviews: read after each turn, then every 3 s while one runs (at most 5 min).
  const [reviewsSince, setReviewsSince] = useState<number | null>(null);
  const reviewsRunning = items.some((item) => item.kind === "reviews" && item.run.status === "running");
  useEffect(() => {
    if (reviewsRunning) setReviewsSince((value) => value ?? Date.now());
  }, [reviewsRunning]);
  useEffect(() => {
    if (reviewsSince === null || !liveId) return;
    let live = true;
    const read = () =>
      api
        .reviewRuns(liveId)
        .then((runs) => {
          if (!live) return;
          setItems((list) => placeReviews(list, runs, liveId));
          if (!runs.some((run) => run.status === "running") || Date.now() - reviewsSince > 5 * 60_000)
            setReviewsSince(null);
        })
        // A server without the route, or offline: stop until the next turn instead of asking every 3 s.
        .catch(() => {
          if (live) setReviewsSince(null);
        });
    void read();
    const timer = setInterval(read, 3000);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, [reviewsSince, liveId]);

  // Motor de descoberta, segunda fase: read after each turn, then every 3 s while one is pending (at
  // most 3 min). A message that arrived is added once, also when the transcript already brought it.
  const [followUpsSince, setFollowUpsSince] = useState<number | null>(null);
  useEffect(() => {
    if (followUpsSince === null || !liveId) return;
    let live = true;
    const read = () =>
      api
        .followUps(liveId)
        .then((list) => {
          if (!live) return;
          setItems((current) => {
            let next = current;
            for (const followUp of list) {
              const line = followUp.line;
              if (followUp.status !== "shown" || !line) continue;
              const id = `followup-${followUp.id}`;
              const messageId = line.kind === "assistant" ? line.messageId : undefined;
              const there = next.some(
                (item) => item.id === id || (messageId !== undefined && item.kind === "assistant" && item.messageId === messageId),
              );
              if (there) continue;
              // New in this visit: not marked old, so the live region reads it.
              const added = itemsOf(line, liveId).map((item, index): Item => {
                const fresh = { ...item, id: index ? `${id}-${index}` : id };
                delete fresh.old;
                return fresh;
              });
              next = [...next, ...added];
            }
            return next;
          });
          if (!list.some((item) => item.status === "pending" || item.status === "working") || Date.now() - followUpsSince > 3 * 60_000)
            setFollowUpsSince(null);
        })
        // A server without the route, or offline: stop until the next turn.
        .catch(() => {
          if (live) setFollowUpsSince(null);
        });
    void read();
    const timer = setInterval(read, 3000);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, [followUpsSince, liveId]);

  // The single chat: what the frame asked to send (the tour's example, the welcome conversation).
  const { outbox, onOutboxSent } = props;
  const sentOutbox = useRef<number | null>(null);
  useEffect(() => {
    if (!outbox || sentOutbox.current === outbox.id || state !== "ready" || busy) return;
    sentOutbox.current = outbox.id;
    onOutboxSent?.();
    if (outbox.kind === "message") {
      void send(outbox.text);
      return;
    }
    // The welcome conversation is its own session (the server asks its five questions there).
    void (async () => {
      try {
        const { sessionId, greeting } = await api.newSession(true);
        const now = new Date().toISOString();
        liveRef({ id: sessionId, lastAt: now });
        setSessions((list) => [{ id: sessionId, onboarding: true, startedAt: now, lastAt: now, messages: 0 }, ...(list ?? [])]);
        setLoaded((count) => count + 1);
        if (greeting) setItems((list) => [...list, { id: uid(), session: sessionId, at: now, kind: "assistant", text: greeting }]);
        setItems((list) => [...list, said(sessionId, WELCOME_FIRST)]);
        await runTurn({ type: "message", text: WELCOME_FIRST }, sessionId);
      } catch (error) {
        unopened(error);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outbox, state, busy, send, runTurn, onOutboxSent]);

  const stop = () => {
    // The second click of a double click on Enviar lands here: not a request to stop.
    if (performance.now() - turnStartedAt.current < STOP_GRACE_MS) return;
    // The turn goes on on the server without this stream: only the server stops it.
    const session = turnSession.current;
    controller.current?.abort();
    if (session) {
      const request = api.stopTurn(session).catch(() => undefined);
      stopping.current = request;
      void request.finally(() => {
        if (stopping.current === request) stopping.current = null;
      });
    }
    setItems((list) => [
      ...list,
      { id: uid(), session: live.current?.id ?? "", at: new Date().toISOString(), kind: "notice", text: "Parei. O que já chegou continua aqui." },
    ]);
  };
  const storeOptions = mention ? filterStores(me?.stores ?? [], mention.query, chosenStores) : [];
  const listOpen = storeOptions.length > 0;
  const pickMentioned = (domain: string) => {
    if (!mention) return;
    const next = pickStore(draft, mention);
    setDraft(next.text);
    setChosenStores((list) => (list.includes(domain) ? list : [...list, domain]));
    setMention(null);
    track("store_mentioned", { store: domain });
    requestAnimationFrame(() => box.current?.setSelectionRange(next.caret, next.caret));
  };
  /** A photo picked, pasted or dropped on the composer: attached to the next message, as the camera does. */
  const attachImage = (file: File, from: "picker" | "paste" | "drop") => {
    if (busy || state !== "ready" || photo.working !== null) return;
    if (from !== "picker") track("photo_pasted", { from });
    void photo.pick(file);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (listOpen) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const step = event.key === "ArrowDown" ? 1 : -1;
        setActiveStore((index) => (index + step + storeOptions.length) % storeOptions.length);
        return;
      }
      if (event.key === "Enter" || event.key === "Tab") {
        event.preventDefault();
        const option = storeOptions[activeStore] ?? storeOptions[0];
        if (option) pickMentioned(option.domain);
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        setMention(null);
        return;
      }
    }
    // Escape lets go of the message being answered.
    if (event.key === "Escape" && reply) {
      event.preventDefault();
      setReply(null);
      return;
    }
    // Enter sends, Shift+Enter breaks the line; while composing an accent (IME) Enter is the IME's.
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void send(draft);
    }
  };

  if (state === "expired" && !props.onExpired) return <SignIn expired onDone={load} />;
  if (state === "missing")
    return (
      <main id="conteudo" className="mx-auto max-w-md px-5 py-12">
        <p className="text-body text-ink">Esta conversa não existe ou é de outra conta.</p>
        <Link href="/conversas" className={`${outlineButton} mt-4 inline-flex items-center`}>
          Voltar para a conversa
        </Link>
      </main>
    );
  if (state === "error")
    return (
      <main id="conteudo" className="mx-auto max-w-md px-5 py-12">
        <p role="alert" className="text-body text-ink">
          Não consegui abrir a conversa agora.
        </p>
        <button type="button" className={`${outlineButton} mt-4`} onClick={load}>
          Tentar de novo
        </button>
      </main>
    );

  const lastAssistant = [...items].reverse().find((item) => item.kind === "assistant")?.id;
  // The thumbs go under the last answer of each turn (a turn is counted per session).
  const lastOfTurn = new Map<string, string>();
  for (const item of items) if (item.kind === "assistant" && item.turn) lastOfTurn.set(`${item.session}:${item.turn}`, item.id);
  const closesTurn = new Set(lastOfTurn.values());
  const rate = async (session: string, turn: number, rating: AnswerRatingChange, detail?: AnswerRatingDetail) => {
    await rateAnswer(session, { turn, rating, ...detail });
    setItems((list) =>
      list.map((item) =>
        item.kind === "assistant" && item.session === session && item.turn === turn ? { ...item, rating: rating === "none" ? null : rating } : item,
      ),
    );
  };
  // The menu of a message: Copiar, Responder and, on an answer, the thumbs of its turn.
  const menuItem = menuFor ? items.find((item) => item.id === menuFor.id) : undefined;
  const menuMessage = menuItem && (menuItem.kind === "user" || menuItem.kind === "assistant") ? menuItem : null;
  const closeMenu = () => {
    // The focus goes back to the message the menu came from.
    if (menuFor) document.querySelector<HTMLElement>(`[data-line="${CSS.escape(menuFor.id)}"]`)?.focus({ preventScroll: true });
    setMenuFor(null);
  };
  const copyMessage = async (item: Extract<Item, { kind: "user" | "assistant" }>) => {
    try {
      await navigator.clipboard.writeText(messageText(item));
      setCopied(true);
      track("message_copied", { role: item.kind });
    } catch {
      // Without clipboard permission the text can still be selected by hand: nothing to say.
    }
  };
  const replyToMessage = (item: Extract<Item, { kind: "user" | "assistant" }>) => {
    setReply({
      sessionId: item.session,
      ...(item.messageId ? { messageId: item.messageId } : {}),
      role: item.kind,
      text: (messageText(item) || "(componentes)").slice(0, 600),
    });
    track("message_reply_started", { role: item.kind, old: Boolean(item.old) });
    requestAnimationFrame(() => box.current?.focus());
  };
  /** The line a reply quotes, when it is loaded: a tap on the quote goes there. */
  const quoted = (target: ReplyTo) =>
    items.find(
      (item) =>
        item.kind === target.role &&
        ((target.messageId && item.messageId === target.messageId) ||
          (item.session === target.sessionId && messageText(item).startsWith(target.text.slice(0, 60)))),
    );
  const goToLine = (id: string) => {
    const element = document.querySelector<HTMLElement>(`[data-line="${CSS.escape(id)}"]`);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element?.scrollIntoView({ block: "center", behavior: reduce ? "instant" : "smooth" });
    element?.focus({ preventScroll: true });
    setFound(id);
  };
  // An answer's buttons work only on the last answer, while its session is still the one going on.
  const stillGoing = live.current ? !startsNewSession(live.current.lastAt) : false;
  const researchFor = (item: Item): ResearchContext | null => contexts.get(item.id) ?? null;
  const hostFor = (item: Item): ProgramHost => ({
    sessionId: item.session,
    interactive: item.id === lastAssistant && !busy && item.session === liveId && stillGoing,
    // The answered card already shows the answer: no echo as a message of the person (21/11/2026).
    answer: (answers) => {
      if (busy) return;
      track("conversation_reply_selected", { answers: Object.keys(answers).length });
      void runTurn({ type: "ui_answer", answers }, item.session);
    },
    say: (text) => {
      if (!busyNow.current) void send(text);
    },
    answerWatch: (watchId, text) => {
      if (busy) return;
      setItems((list) => [...list, said(item.session, text)]);
      void runTurn({ type: "message", text, intent: "watch", watchId }, item.session);
    },
    storeHosts: storeHostsOf(me?.stores),
    foundUrls,
    research: researchFor(item),
    searchAgain: (text, skipPersonal) => {
      if (busy || busyNow.current) return;
      setItems((list) => [...list, said(item.session, text)]);
      void runTurn(
        { type: "message", text, repeatResearch: true, ...(skipPersonal.length ? { skipPersonal } : {}) },
        item.session,
      );
    },
    picked: picked?.url ?? null,
    pick: (product) => {
      track(product ? "product_picked" : "product_unpicked");
      setPicked(product);
    },
  });

  // What was read from the server is drawn apart from what is said in this visit: only the new
  // lines are a live region, so reading older history is not announced line by line.
  const kept = items.filter((item) => item.old);
  const fresh = items.filter((item) => !item.old);
  const ordered = [...kept, ...fresh];
  const days = dayStarts(ordered);
  const draw = (item: Item, index: number) => {
    const day = days.get(index);
    const mark = found === item.id ? "found" : "";
    const line = (children: ReactNode, className = "", handlers: object = {}) => (
      <div key={item.id} data-line={item.id} tabIndex={-1} className={`scroll-mt-24 scroll-mb-40 rounded-panel focus:outline-none ${mark} ${className}`} {...handlers}>
        {children}
      </div>
    );
    const menuHandlers = messageMenuHandlers((at) => setMenuFor({ id: item.id, at }));
    let body: ReactNode;
    if (item.kind === "user") {
      const answered = item.replyTo ? quoted(item.replyTo) : undefined;
      const message = (
        <UserMessage
          text={item.text}
          stores={item.stores}
          options={me?.stores}
          quote={item.replyTo ? { ...item.replyTo, onOpen: answered ? () => goToLine(answered.id) : undefined } : undefined}
          // The page's selection is ink on on-ink, the bubble's own colors: inverted here, or a selection is invisible.
          className={`${bubble} rounded-ee-tag bg-ink text-on-ink selection:bg-on-ink selection:text-ink [-webkit-touch-callout:none]`}
        />
      );
      body = line(
        item.photoId ? (
          <div className="flex flex-col items-end gap-2">
            <SentPhoto photoId={item.photoId} />
            {message}
          </div>
        ) : (
          message
        ),
        `ms-auto ${bubbleWidth}`,
        menuHandlers,
      );
    }
    else if (item.kind === "notice" && item.memories?.length) {
      const values = [...new Set(item.memories.map((note) => note.value))];
      body = line(
        <p className="text-center text-small text-graphite">
          Guardei {values.length === 1 ? "1 preferência" : `${values.length} preferências`}: {values.join(", ")} ·{" "}
          <Link href="/conversas/perfil" className="underline underline-offset-2 hover:text-ink">
            ver no perfil
          </Link>
        </p>,
      );
    } else if (item.kind === "notice")
      body = line(
        <p
          role={item.error && !item.saved && !item.old ? "alert" : undefined}
          className={`text-small ${item.error ? "font-medium text-alert" : "text-center text-graphite"}`}
        >
          {item.text}
        </p>,
      );
    else if (item.kind === "frame") body = line(<Program code={item.code} streaming={false} host={hostFor(item)} />);
    else if (item.kind === "research")
      body = line(<ResearchRunSummary run={item.run} onStores={item.run.runId === storesRunId ? openStores : undefined} />);
    else if (item.kind === "activity")
      body = line(
        item.activity.endedAt === undefined ? (
          <LiveActivity activity={item.activity} />
        ) : (
          <ActivitySummary
            activity={item.activity}
            onStores={storesRunId && item.activity.runs[storesRunId] ? openStores : undefined}
          />
        ),
      );
    else if (item.kind === "media") body = line(<ProductVideos media={item.media} />);
    else if (item.kind === "photo_finds")
      body = line(
        <PhotoFindsCard
          finds={item.finds}
          busy={busy || state !== "ready"}
          onSearch={(find) =>
            void send(`Onde compro o item ${find.item} da foto (${find.name})?`, {
              photoId: item.finds.photoId,
              session: item.session,
            })
          }
        />,
      );
    else if (item.kind === "reviews")
      body = line(
        <ReviewSynthesisCard
          run={item.run}
          storeHosts={storeHostsOf(me?.stores)}
          onOpen={(sourceId) => track("review_link_opened", { source_id: sourceId })}
        />,
      );
    else
      body = line(
        <div className="flex flex-col items-start gap-2">
          {splitAnswer(item.text).map((part, at) =>
            part.kind === "text" ? (
              <p
                key={at}
                className={`${bubble} ${bubbleWidth} rounded-es-tag bg-surface text-ink shadow-raised [-webkit-touch-callout:none]`}
                {...(item.streaming ? {} : menuHandlers)}
              >
                {at === 0 ? <span className="sr-only">tone: </span> : null}
                {part.text}
              </p>
            ) : (
              <div key={at} className="w-full">
                <Program code={part.code} streaming={Boolean(item.streaming) && !part.complete} host={hostFor(item)} />
              </div>
            ),
          )}
          {item.turn && !item.streaming && closesTurn.has(item.id) ? (
            <AnswerRating rating={item.rating ?? null} onRate={(rating, detail) => rate(item.session, item.turn ?? 0, rating, detail)} />
          ) : null}
        </div>,
      );
    return [
      day ? (
        <div key={`dia-${item.id}`} className="flex justify-center py-2">
          <h2 className="rounded-full bg-sunken px-3 py-1 text-caption font-medium text-graphite">
            <time dateTime={day}>{dayLabel(day)}</time>
          </h2>
        </div>
      ) : null,
      body,
    ];
  };

  // "Escolher lojas" sits on the line of the latest search of the conversation going on, and only
  // there: it repeats that search with the stores chosen (25/11/2026, no longer a fixed box).
  const latestResearch = items.flatMap((item) => item.kind === "research" ? [item.run] : item.kind === "activity" ? Object.values(item.activity.runs) : []).filter((run) => run.result).at(-1);
  const preferenceCategory = storePreferenceCategory(latestResearch?.result?.intent.query ?? "");
  const storesRunId = latestResearch && latestResearch.sessionId === liveId && stillGoing ? latestResearch.runId : null;
  const repeatResearch = latestResearch ? async () => {
    if (busyNow.current || state !== "ready") return;
    const text = "Pesquisar de novo nas lojas que escolhi";
    const session = latestResearch.sessionId;
    setItems((list) => [...list, said(session, text)]);
    await runTurn({ type: "message", text, repeatResearch: true }, session);
  } : undefined;

  const composer = (
    <div className="sticky bottom-0 z-[5] -mx-1 flex flex-col gap-2 bg-paper px-1 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2">
      {/* What the tone is doing is said in the conversation itself (Activity), above its answer. */}
      {picked ? (
        <PickedProductBar
          product={picked}
          storeHosts={[...STORE_HOSTS, ...storeHostsOf(me?.stores)]}
          busy={busy}
          onVideos={() => void showMedia()}
          onReviews={() => void showReviews()}
          onRemove={() => {
            track("product_unpicked");
            setPicked(null);
          }}
        />
      ) : null}
      <p role="status" className={copied ? "text-small text-graphite" : "sr-only"}>
        {copied ? "Mensagem copiada." : ""}
      </p>
      {menuMessage && menuFor ? (
        <MessageMenu
          at={menuFor.at}
          onClose={() => closeMenu()}
          onCopy={() => void copyMessage(menuMessage)}
          onReply={() => replyToMessage(menuMessage)}
          rating={
            menuMessage.kind === "assistant" && menuMessage.turn
              ? {
                  value: menuMessage.rating ?? null,
                  onRate: (value) => void rate(menuMessage.session, menuMessage.turn ?? 0, value),
                }
              : null
          }
        />
      ) : null}
      {reply ? (
        <div className="flex items-center gap-2 rounded-panel bg-surface py-1 pe-1 ps-4 shadow-raised">
          <div className="min-w-0 flex-1 border-s-2 border-ink py-1.5 ps-3">
            <p className="text-caption font-medium text-graphite">{reply.role === "assistant" ? "Respondendo à tone" : "Respondendo à sua mensagem"}</p>
            <p className="line-clamp-2 text-small text-ink">{reply.text}</p>
          </div>
          <button
            type="button"
            aria-label="Cancelar a resposta"
            onClick={() => {
              setReply(null);
              box.current?.focus();
            }}
            className="press grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-sunken focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      ) : null}
      <PhotoReference state={photo} busy={busy} />
      <ChosenStores
        stores={me?.stores ?? []}
        chosen={chosenStores}
        onRemove={(domain) => setChosenStores((list) => list.filter((entry) => entry !== domain))}
      />
      <div
        className="relative flex items-end gap-1 rounded-card bg-surface p-1 shadow-raised has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-ink"
        onDragOver={(event) => {
          if ([...event.dataTransfer.types].includes("Files")) event.preventDefault();
        }}
        onDrop={(event) => {
          const image = imageOf(event.dataTransfer);
          if (!image) return;
          event.preventDefault();
          attachImage(image, "drop");
        }}
      >
        <PhotoPicker
          className="size-11 hover:bg-sunken"
          disabled={busy || state !== "ready" || photo.working !== null}
          onFile={(file) => attachImage(file, "picker")}
        />
        <label htmlFor="mensagem" className="sr-only">
          Mensagem
        </label>
        {listOpen ? (
          <StoreOptions
            id="lojas-mencao"
            options={storeOptions}
            active={Math.min(activeStore, storeOptions.length - 1)}
            onActive={setActiveStore}
            onPick={(option) => pickMentioned(option.domain)}
          />
        ) : null}
        <textarea
          id="mensagem"
          ref={box}
          rows={1}
          maxLength={4000}
          value={draft}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={listOpen}
          aria-controls={listOpen ? "lojas-mencao" : undefined}
          aria-activedescendant={listOpen ? `lojas-mencao-${Math.min(activeStore, storeOptions.length - 1)}` : undefined}
          enterKeyHint="send"
          placeholder={
            reply
              ? "Responder à mensagem"
              : photo.photo
              ? "Pergunte sobre a foto ou só envie"
              : state === "loading"
              ? "Carregando… já dá para escrever"
              : me?.stores?.length
                ? "Mensagem · @ para lojas"
                : "Mensagem para a tone"
          }
          onChange={(event) => {
            setDraft(event.target.value);
            setMention(me?.stores?.length ? mentionAt(event.target.value, event.target.selectionStart) : null);
            setActiveStore(0);
          }}
          onBlur={() => setMention(null)}
          onKeyDown={onKeyDown}
          onPaste={(event) => {
            const image = imageOf(event.clipboardData);
            if (!image) return;
            event.preventDefault();
            attachImage(image, "paste");
          }}
          // Writing while the conversation loads: on 04/11/2026 a slow load left this box locked
          // and the tester clicked it again and again. Only sending waits for "ready".
          disabled={state !== "ready" && state !== "loading"}
          className="max-h-48 min-h-11 flex-1 resize-none bg-transparent px-2 py-2.5 text-body text-ink outline-none [field-sizing:content] placeholder:text-graphite"
        />
        {busy ? (
          <button
            type="button"
            onClick={stop}
            aria-label="Parar a resposta"
            className="press grid size-11 shrink-0 place-items-center rounded-full bg-sunken text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <StopIcon />
          </button>
        ) : (
          <button
            type="button"
            disabled={state !== "ready" || (!draft.trim() && !photo.photo)}
            onClick={() => void send(draft)}
            aria-label="Enviar"
            className="press grid size-11 shrink-0 place-items-center rounded-full bg-ink text-on-ink disabled:bg-rule disabled:text-graphite focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <SendIcon />
          </button>
        )}
      </div>
    </div>
  );

  const chat = (
    <main id="conteudo" className="mx-auto flex w-full max-w-3xl flex-1 flex-col">
      <h1 className="sr-only">Conversa com a tone</h1>
      <div data-ph-mask className="flex flex-1 flex-col justify-end gap-3 pb-4 pt-2">
        <div ref={top} aria-hidden={!hasOlder} />
        {hasOlder ? (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => void loadOlder()}
              disabled={older === "loading"}
              className="press min-h-11 rounded-full px-4 text-ui text-graphite hover:text-ink disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {older === "loading" ? "Carregando mensagens anteriores…" : older === "failed" ? "Tentar carregar as anteriores de novo" : "Ver mensagens anteriores"}
            </button>
          </div>
        ) : null}
        {state === "loading" ? (
          <p role="status" className="text-center text-small text-graphite">
            Carregando a conversa…
          </p>
        ) : null}
        {state === "ready" && items.length === 0 ? props.empty : null}
        <div className="flex flex-col gap-3">{kept.map((item, index) => draw(item, index))}</div>
        <div role="log" aria-live="polite" aria-relevant="additions" aria-label="Mensagens novas" className="flex flex-col gap-3 empty:hidden">
          {fresh.map((item, index) => draw(item, kept.length + index))}
        </div>
        <div ref={bottom} />
      </div>
      {storesOpen && latestResearch ? (
        <StorePreferencesSheet
          category={preferenceCategory}
          suggested={latestResearch.result?.offers.map((offer) => offer.store) ?? []}
          options={me?.stores ?? []}
          busy={busy}
          onResearch={repeatResearch}
          onClose={() => setStoresOpen(false)}
        />
      ) : null}
      {composer}
    </main>
  );
  return chat;
}

/**
 * T16: what the research of this page cannot do, said in the header. The list of stores read
 * directly ("Também pesquiso direto em…") left the header on 10/11/2026: noise above every conversation.
 */
export function researchNote(me: Me | null): string | null {
  return me?.remoteStores?.length ? null : "Escolher a variação e pôr no carrinho, só na loja";
}
