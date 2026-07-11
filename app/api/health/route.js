// Because this file sits at app/api/health/route.js, its URL is /api/health.
// Exporting a function named GET makes it answer GET requests to that URL.
export async function GET() {
  return Response.json({ ok: true });
}
