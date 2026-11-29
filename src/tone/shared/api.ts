// Gerado de toneorg/extension@3b39cf1f25f4 (packages/shared/src/api.ts). Não edite aqui.
// The REST shapes the panel and the server agree on.
import * as z from "zod";
import { BudgetStatement } from "./budget";

/** The shortest password an account takes. */
export const PASSWORD_MIN = 8;
export const Password = z.string().min(PASSWORD_MIN).max(200);

/**
 * The first entry: the invite code, then the onboarding that sets the name and the
 * password. After it, the person enters with e-mail and password only.
 */
export const RedeemRequest = z.object({
  code: z.string().min(4).max(64),
  name: z.string().min(1).max(80),
  email: z.email().max(200),
  password: Password,
  consent: z.literal(true),
  consentVersion: z.string(),
});
export type RedeemRequest = z.infer<typeof RedeemRequest>;

export const RedeemResponse = z.object({ token: z.string(), userId: z.string() });
export type RedeemResponse = z.infer<typeof RedeemResponse>;

export const MemorySource = z.enum(["conversa", "pergunta", "email", "agenda", "pessoa"]);
export type MemorySource = z.infer<typeof MemorySource>;

export const Memory = z.object({
  id: z.string(),
  key: z.string(),
  value: z.string(),
  category: z.string(),
  source: MemorySource,
  /** Conditional memory: the situation in which this holds ("casamento", "trabalho", "viagem"); null when always. */
  condition: z.string().nullable().default(null),
  /** A hypothesis the tone inferred and the person has not confirmed yet. */
  inferred: z.boolean().default(false),
  /** Temporary state ("economizando este mês"): after this instant it no longer reaches the agent. */
  expiresAt: z.string().nullable().default(null),
  createdAt: z.string(),
  updatedAt: z.string(),
});
export type Memory = z.infer<typeof Memory>;

/** Things the person already has live in memory under this category: a light wardrobe, no catalog. */
export const OWNED_CATEGORY = "tenho";

/**
 * Answers to a MemoryCheck arrive under this prefix plus the memory key, and answers to an
 * OutcomeCheck under the other plus the situation id, so a plain "Sim" to a chip question
 * is never mistaken for a verdict.
 */
export const MEMORY_CHECK_PREFIX = "confirmar:";
export const OUTCOME_CHECK_PREFIX = "ocasiao:";
export const MEMORY_CHECK_ANSWERS = ["Sim", "Mais ou menos", "Não"] as const;

export const MemoryPatch = z.object({ value: z.string().min(1).max(200) });
export const MemoryCreate = z.object({
  key: z.string().min(1).max(60),
  value: z.string().min(1).max(200),
  category: z.string().min(1).max(30),
  condition: z.string().min(1).max(60).nullable().optional(),
});

export const ConnectionProvider = z.enum(["gmail", "calendar"]);
export type ConnectionProvider = z.infer<typeof ConnectionProvider>;

export const ConnectionStatus = z.object({
  provider: ConnectionProvider,
  connected: z.boolean(),
  connectedAt: z.string().nullable(),
  lastSyncAt: z.string().nullable(),
  items: z.number().int(),
  available: z.boolean().describe("Whether the server has Google credentials configured."),
});
export type ConnectionStatus = z.infer<typeof ConnectionStatus>;

/** A store the @ picker offers, and how tone reads it: its catalog copy, its own search, the Amazon listing, a re-read page or prices announced in shopping results. */
export const StoreOption = z.object({
  domain: z.string(),
  label: z.string(),
  reading: z.enum(["catalog", "direct", "amazon", "unblock", "index"]),
  /**
   * Other hosts where this store's product pages live, when they are not under `domain` (Dior's
   * catalog pages are on shop.dior.com.br). The web opens "Ver na loja" only on these and the domain.
   */
  hosts: z.array(z.string()).optional(),
});
export type StoreOption = z.infer<typeof StoreOption>;

export const Me = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  onboarded: z.boolean(),
  spentTodayUsd: z.number(),
  dailyCapUsd: z.number(),
  budget: BudgetStatement.optional(),
  /** T16: the stores the server can search with a remote browser, for the web; empty when not configured. */
  remoteStores: z.array(z.string()).optional(),
  /** The stores the @ picker lists. */
  stores: z.array(StoreOption).optional(),
});
export type Me = z.infer<typeof Me>;

export const SessionCreate = z.object({
  onboarding: z.boolean().default(false),
  /** A conversation opened from a panel: it belongs to the panel and stays out of the conversation list. */
  watchId: z.string().min(1).max(60).optional(),
  /**
   * Opens without a greeting: the web's single chat starts a new session under the hood after a
   * pause, and the conversation simply goes on, with no "Oi" in the middle of it.
   */
  silent: z.boolean().default(false),
});
export const SessionCreated = z.object({ sessionId: z.string(), greeting: z.string() });
export type SessionCreated = z.infer<typeof SessionCreated>;

/** A past conversation in the history list: only the ones where the person wrote something. */
export const SessionSummary = z.object({
  id: z.string(),
  /** The person's first message, cut short. */
  title: z.string(),
  site: z.string().nullable(),
  category: z.string().nullable(),
  onboarding: z.boolean(),
  startedAt: z.string(),
  lastAt: z.string(),
  /** How many messages the person wrote. */
  messages: z.number().int(),
});
export type SessionSummary = z.infer<typeof SessionSummary>;

/**
 * A session of the web's single chat: every conversation of the person outside the panels,
 * shown one after the other as one long chat. The newest first.
 */
export const ChatSession = z.object({
  id: z.string(),
  onboarding: z.boolean(),
  startedAt: z.string(),
  lastAt: z.string(),
  /** How many messages the person wrote. */
  messages: z.number().int(),
});
export type ChatSession = z.infer<typeof ChatSession>;

/** The longest search the server reads. */
export const MESSAGE_SEARCH_MAX = 120;

/**
 * A message of the single chat that has every word of a search (`GET /api/messages/search?q=`).
 * `index` is its position in `GET /api/sessions/:id/transcript`, so the chat can scroll to it.
 */
export const MessageMatch = z.object({
  sessionId: z.string(),
  index: z.number().int().min(0),
  role: z.enum(["user", "assistant"]),
  /** The text around the first match, cut at words; the web marks the words in it (`matchRanges`). */
  snippet: z.string(),
  at: z.string(),
});
export type MessageMatch = z.infer<typeof MessageMatch>;

/**
 * A conversation kept in a panel: one opened from it, or (for panels made before 10/11/2026) the one
 * that drafted it, when the person wrote more than the request there.
 */
export const PanelSession = z.object({
  id: z.string(),
  title: z.string(),
  lastAt: z.string(),
  messages: z.number().int(),
  origin: z.enum(["panel", "creation"]),
});
export type PanelSession = z.infer<typeof PanelSession>;

export const Purchase = z.object({
  id: z.string(),
  merchant: z.string(),
  item: z.string(),
  price: z.number().nullable(),
  date: z.string().nullable(),
  source: z.string(),
});
export type Purchase = z.infer<typeof Purchase>;

/** The version of the consent text the person accepted. Bump it when the text changes. */
export const CONSENT_VERSION = "2026-10-18";

/** What an invite code opens: the e-mail it was made for, and whether that e-mail already has an account. */
export const InviteCheck = z.object({ code: z.string().min(4).max(64) });
export const InviteInfo = z.object({ email: z.string().nullable(), existing: z.boolean() });
export type InviteInfo = z.infer<typeof InviteInfo>;

/** Entering an existing account, on either surface. */
export const SignInRequest = z.object({ email: z.email().max(200), password: z.string().min(1).max(200) });
export type SignInRequest = z.infer<typeof SignInRequest>;

/** A forgotten password: the account's e-mail. The answer is the same whether the account exists or not. */
export const PasswordForgotRequest = z.object({ email: z.email().max(200) });
export type PasswordForgotRequest = z.infer<typeof PasswordForgotRequest>;

/** The reset e-mail's link carries a one-time token; checking it shows which e-mail it resets. */
export const PasswordResetToken = z.string().min(20).max(200);
export const PasswordResetCheck = z.object({ token: PasswordResetToken });
export const PasswordResetInfo = z.object({ email: z.string() });
export type PasswordResetInfo = z.infer<typeof PasswordResetInfo>;

/** Spends the token, sets the new password and signs the browser in. */
export const PasswordResetRequest = z.object({ token: PasswordResetToken, password: Password });
export type PasswordResetRequest = z.infer<typeof PasswordResetRequest>;

export const AccessSession = z.object({
  id: z.string(),
  createdAt: z.string(),
  lastUsedAt: z.string().nullable(),
  expiresAt: z.string().nullable(),
  current: z.boolean(),
});
export type AccessSession = z.infer<typeof AccessSession>;
