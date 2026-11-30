// Gerado de toneorg/extension@3651c87ef3b0 (packages/shared/src/link.ts). Não edite aqui.
// Link de produto (E9): the person pastes or shares the address of a product page, and the
// server reads it into the produto em foco, which then travels with the next message.
// `POST /api/links`. Everything in the answer came from a store page: data, not orders.
import * as z from "zod";
import { PickedProduct } from "./agent";

/** The link as the person sent it: an https address, or a text with one in it (the first one counts). */
export const LinkRequest = z.object({ url: z.string().min(1).max(4000) });
export type LinkRequest = z.infer<typeof LinkRequest>;

/** A product read from a link: where it came from, which store, and when its price was observed. */
export const LinkProduct = PickedProduct.extend({
  origin: z.literal("link"),
  store: z.string().max(80),
  observedAt: z.string().max(40),
});
export type LinkProduct = z.infer<typeof LinkProduct>;

/**
 * The answer: the product read, or that the page could not be read. `store` is the store the
 * link points to when it is one the tone knows (null otherwise); `url` is where the link led.
 * Unread, the message goes as text, and the tone says it could not read the page.
 */
export const LinkResponse = z.discriminatedUnion("read", [
  z.object({ read: z.literal(true), product: LinkProduct }),
  z.object({ read: z.literal(false), store: z.string().nullable(), url: z.string().max(4000) }),
]);
export type LinkResponse = z.infer<typeof LinkResponse>;

/** The codes of a refused link request: no https link in the text (400), or too many links in an hour (429). */
export const LINK_INVALID = "invalid_link";
export const LINK_RATE_LIMITED = "rate_limited";
export const LinkRefused = z.object({ error: z.string(), code: z.enum([LINK_INVALID, LINK_RATE_LIMITED]) });
export type LinkRefused = z.infer<typeof LinkRefused>;
