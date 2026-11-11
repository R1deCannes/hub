import { NextResponse, type NextRequest } from "next/server";

// Feature 1 · SSO — GET /sso/callback?code=…&state=… : the identity provider sends the user back here.
export async function GET(request: NextRequest) {
  return NextResponse.redirect(new URL("/", request.url));
}
