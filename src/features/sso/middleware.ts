import { NextResponse, type NextRequest } from "next/server";

// Feature 1 · SSO — the route guard. It runs on the edge runtime: no Prisma here.
// src/middleware.ts re-exports it and holds the matcher.
export function middleware(request: NextRequest) {
  void request;
  return NextResponse.next();
}
