import { NextResponse, type NextRequest } from "next/server";

// Supplier photos live on many hosts, some without CORS headers, so the
// product pages load them through here.
export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");
  if (!url) return NextResponse.json({ error: "missing_url" }, { status: 400 });

  const upstream = await fetch(url);
  const body = await upstream.arrayBuffer();
  return new NextResponse(body, {
    status: upstream.status,
    headers: {
      "content-type": upstream.headers.get("content-type") ?? "application/octet-stream",
      "cache-control": "public, max-age=86400",
    },
  });
}
