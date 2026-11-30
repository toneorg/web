"use client";
// Product analytics of the web app, in one place. Every event the web sends to
// PostHog is named here, so the list of what is measured can be read in one
// file (docs/analytics.md has the whole catalog, server events included).
//
// What never goes: what the person wrote (messages, memories, panel requests),
// e-mail, name, product titles. Only kinds, counts, durations and outcomes.
// The one exception is feedback, which the person writes to the team on purpose.
//
// The server also sends events for the same person id (message_sent,
// recommendation_shown, recommendation_clicked, $ai_generation, cost_recorded…),
// so a funnel can mix both.
import posthog from "posthog-js";

export type WebEvent =
  // Entry
  | "sign_in_completed"
  | "sign_in_failed"
  | "invite_checked"
  | "invite_link_opened"
  | "password_reset_requested"
  | "password_reset_link_opened"
  | "password_reset_completed"
  | "signed_out"
  // Onboarding
  | "onboarding_started"
  | "onboarding_step_viewed"
  | "onboarding_completed"
  | "onboarding_skipped"
  | "onboarding_reopened"
  | "welcome_chat_started"
  | "welcome_chat_dismissed"
  // Conversations
  | "conversation_started"
  | "conversation_opened"
  | "conversation_message_sent"
  | "conversation_turn_completed"
  | "conversation_turn_failed"
  | "conversation_turn_stopped"
  // The page followed a turn again that went on without it (a hidden tab, a dropped connection).
  | "conversation_turn_resumed"
  | "conversation_reply_selected"
  // The menu of a message (right click, long press): role only, never the text.
  | "message_copied"
  | "message_reply_started"
  | "product_picked"
  | "carousel_view_changed"
  | "used_filter_opened"
  | "used_filter_skipped"
  | "used_filter_changed"
  | "used_filter_change_failed"
  | "product_unpicked"
  | "store_mentioned"
  | "store_preferences_opened"
  | "store_preferences_saved"
  | "product_videos_requested"
  | "review_link_opened"
  | "product_videos_failed"
  | "product_reviews_requested"
  | "product_reviews_failed"
  | "photo_search_started"
  // Busca por foto: a photo attached, a page of the "Na foto" card opened, "Buscar nas lojas"
  | "photo_attached"
  | "photo_pasted"
  | "photo_find_opened"
  | "photo_find_search"
  | "situation_outcome_recorded"
  // The single chat: its history, the search and the profile drawer
  | "chat_history_loaded"
  | "chat_session_started"
  | "chat_jumped"
  | "search_opened"
  | "messages_searched"
  | "search_result_opened"
  | "profile_opened"
  // Decision board and watches drawn by the agent
  | "decision_changed"
  | "store_link_blocked"
  | "recommendation_rejected_clicked"
  | "watch_draft_saved"
  | "watch_draft_confirmed"
  | "watch_draft_answered"
  | "watch_panel_opened_from_chat"
  // Panels (watches) on the left
  | "panel_create_opened"
  | "panel_opened"
  | "panel_planned"
  | "panel_answered"
  | "panel_plan_failed"
  | "panel_created"
  | "panel_action"
  | "panel_action_failed"
  | "panel_check_finished"
  | "panel_page_opened"
  | "panel_first_reading"
  | "panel_asked_in_chat"
  | "panel_verdict_store_clicked"
  // Profile and data
  | "memory_added"
  | "memory_confirmed"
  | "memory_deleted"
  | "memories_cleared"
  | "consent_revoked"
  | "data_exported"
  | "account_deleted"
  | "watch_muted_by_link"
  // Feedback
  | "feedback_opened"
  | "feedback_submitted"
  | "feedback_failed"
  // Health
  | "api_request_failed"
  // Public pages (src/landing): the forms, never what was typed in them
  | "waitlist_joined"
  | "waitlist_failed"
  | "pilot_requested"
  | "pilot_failed";

type Value = string | number | boolean | null | undefined;

/** Sends one event. Safe without PostHog configured: posthog-js then does nothing. */
export function track(event: WebEvent, properties: Record<string, Value> = {}) {
  try {
    posthog.capture(event, { surface: "web", ...properties });
  } catch {
    // Analytics never break the app.
  }
}

/** The route of an API path without ids, so failures group by endpoint ("sessions/:id/transcript"). */
export function routeOf(path: string): string {
  return path
    .split("?")[0]
    .split("/")
    .map((part, index) => (index > 0 && /\d|^[A-Za-z0-9_-]{16,}$/.test(part) ? ":id" : part))
    .join("/");
}

/** Milliseconds since a `performance.now()` mark, rounded. */
export const since = (mark: number) => Math.round(performance.now() - mark);
