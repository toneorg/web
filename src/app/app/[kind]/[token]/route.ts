import { mobileFallback } from "@/lib/mobile-links";

export async function GET(_request: Request, context: { params: Promise<{ kind: string; token: string }> }) {
  const { kind, token } = await context.params;
  return mobileFallback(kind, token);
}
