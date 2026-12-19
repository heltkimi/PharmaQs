// Optional Cloudflare Pages Function proxy for /api/gemini
// Keeps GEMINI_API_KEY strictly server-side if deployed on Cloudflare Pages.
export async function onRequestPost(context) {
  const apiKey = context.env && context.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: "GEMINI_API_KEY not configured" }), {
      status: 503,
      headers: { "Content-Type": "application/json" }
    });
  }
  try {
    const body = await context.request.text();
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body
      }
    );
    const data = await upstream.text();
    return new Response(data, {
      status: upstream.status,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Upstream Gemini request failed" }), {
      status: 502,
      headers: { "Content-Type": "application/json" }
    });
  }
}
