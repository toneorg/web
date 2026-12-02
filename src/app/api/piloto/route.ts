import { receive } from "@/lib/leads";

/** A store asking for a demo, from the form on the home page. */
export async function POST(request: Request) {
  return receive("pilot", request);
}
