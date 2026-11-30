import { androidAssociation } from "@/lib/mobile-links";

export const dynamic = "force-dynamic";
export function GET() {
  return Response.json(androidAssociation(), { headers: { "Cache-Control": "public, max-age=300" } });
}
