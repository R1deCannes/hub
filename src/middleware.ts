// FROZEN. The guard itself is feature 1 (SSO): src/features/sso/middleware.ts.
export { middleware } from "@/features/sso/middleware";

// Every page except the sign-in flow and the static files.
export const config = {
  matcher: ["/((?!login|sso|logout|_next|favicon.ico).*)"],
};
