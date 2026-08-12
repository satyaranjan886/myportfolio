import { NextResponse } from "next/server";

/**
 * This endpoint is intentionally disabled for static hosting targets
 * (e.g., GitHub Pages). Keep it as a clear non-functional API stub.
 */
export const dynamic = "force-static";

const disabledMessage =
  "Contact API is disabled in static deployments. Configure NEXT_PUBLIC_CONTACT_FORM_ENDPOINT or NEXT_PUBLIC_CONTACT_EMAIL.";

export function GET() {
  return NextResponse.json({ ok: false, message: disabledMessage }, { status: 405 });
}

export function POST() {
  return NextResponse.json({ ok: false, message: disabledMessage }, { status: 405 });
}
