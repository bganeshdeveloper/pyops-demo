export async function POST(req: Request) {
  const fail = (error: string, status: number) => Response.json({ error }, { status });
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) return fail("Forbidden", 403);
  if (!req.headers.get("content-type")?.includes("application/json")) return fail("Unsupported request", 415);
  const length=Number(req.headers.get("content-length")||"0");
  if(length>3_000_000)return fail("Request too large",413);
  const body = await req.text();
  if (body.length > 3_000_000) return fail("Request too large", 413);
  if (!process.env.API_URL || !process.env.INTERNAL_KEY) return fail("Enquiries are not configured yet.", 503);
  try {
    // Your reverse proxy must overwrite X-Real-IP, otherwise visitors can spoof it.
    const r = await fetch(`${process.env.API_URL}/v1/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Internal-Key": process.env.INTERNAL_KEY, "X-Client-IP": req.headers.get("x-real-ip") || "unknown" },
      body,
    });
    return new Response(await r.text(), { status: r.status, headers: { "Content-Type": "application/json" } });
  } catch {
    return fail("We couldn't send your enquiry. Please try again later.", 502);
  }
}
