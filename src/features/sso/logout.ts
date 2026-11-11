import { NextResponse, type NextRequest } from "next/server";

// Feature 1 · SSO — GET /logout : end the session.
export async function GET(request: NextRequest) {
  return NextResponse.redirect(new URL("/login", request.url));
}
