export async function onRequestGet({ env }) {
  if (!env.TURNSTILE_SITE_KEY) {
    return Response.json(
      { error: "Turnstile site key is not configured" },
      { status: 503 }
    );
  }

  return Response.json(
    { siteKey: env.TURNSTILE_SITE_KEY },
    {
      headers: {
        "Cache-Control": "no-store"
      }
    }
  );
}
