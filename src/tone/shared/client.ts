// Gerado de toneorg/extension@3651c87ef3b0 (packages/shared/src/client.ts). Não edite aqui.
// Who is calling the API: the surface, its build, the protocol it speaks and the GenUI
// components it can draw. Every client (web, mobile) sends these headers; the server
// reads them once per request.
import * as z from "zod";

/**
 * The protocol between the clients and the server. Changes to this package are additive
 * (new optional fields, new event types the clients ignore); this number goes up only when
 * one cannot be, and the server then refuses mobile builds below its minimum.
 */
export const PROTOCOL_VERSION = 1;

/** `<surface>/<build>`, as in `mobile/1.4.0`. */
export const CLIENT_HEADER = "X-Tone-Client";
/** The protocol version the client speaks, a whole number. */
export const PROTOCOL_HEADER = "X-Tone-Protocol";
/** The GenUI components the client draws, comma-separated (`ProductCard,PreferenceChips`). */
export const GENUI_HEADER = "X-Tone-GenUI";

/** Where the person signed in: each surface has its own credential and its own sessions. */
export const Surface = z.enum(["web", "mobile"]);
export type Surface = z.infer<typeof Surface>;

/** The mobile sign-in answer: the app keeps the token in secure storage and sends it as a bearer. */
export const MobileSession = z.object({ token: z.string(), expiresAt: z.string(), userId: z.string() });
export type MobileSession = z.infer<typeof MobileSession>;

/** The update the server asks of a mobile build below its minimum protocol (HTTP 426). */
export const UPDATE_REQUIRED = "update_required";

export interface ClientInfo {
  /** The surface the client says it is; null when it sent no (or a malformed) client header. */
  kind: Surface | null;
  version: string | null;
  protocol: number | null;
  /** The components it declared; null means it did not say (the whole library). */
  genui: string[] | null;
}

const CLIENT = /^(web|mobile)\/([0-9A-Za-z.+-]{1,32})$/;
const COMPONENT = /^[A-Z][A-Za-z0-9]{0,63}$/;
const MAX_COMPONENTS = 100;

/** Reads the client headers; anything malformed counts as not sent. */
export function parseClient(header: (name: string) => string | undefined): ClientInfo {
  const client = CLIENT.exec(header(CLIENT_HEADER)?.trim() ?? "");
  const protocol = header(PROTOCOL_HEADER)?.trim() ?? "";
  const genui = header(GENUI_HEADER);
  return {
    kind: client ? (client[1] as Surface) : null,
    version: client?.[2] ?? null,
    protocol: /^\d{1,6}$/.test(protocol) ? Number(protocol) : null,
    genui:
      genui === undefined
        ? null
        : [
            ...new Set(
              genui
                .split(",")
                .map((name) => name.trim())
                .filter((name) => COMPONENT.test(name)),
            ),
          ].slice(0, MAX_COMPONENTS),
  };
}

/** The headers a client sends on every request. */
export function clientHeaders(kind: Surface, version: string, genui?: readonly string[]): Record<string, string> {
  return {
    [CLIENT_HEADER]: `${kind}/${version}`,
    [PROTOCOL_HEADER]: String(PROTOCOL_VERSION),
    ...(genui ? { [GENUI_HEADER]: genui.join(",") } : {}),
  };
}
