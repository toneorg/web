import { appleAssociation } from "@/lib/mobile-links";

export const dynamic = "force-dynamic";
export function GET() {
  return Response.json(appleAssociation(), { headers: { "Cache-Control": "public, max-age=300" } });
}
