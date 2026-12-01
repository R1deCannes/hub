// FROZEN for the dojo: shared layout and menu. The account corner is feature 1 (SSO).
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Poppins } from "next/font/google";
import { getOptionalUser } from "@/lib/session";
import { isManager } from "@/lib/roles";
import { AccountMenu } from "@/features/sso/AccountMenu";

export const metadata: Metadata = {
  title: "Hub",
  description: "One place for your apps, your access and your vacations.",
};

export const dynamic = "force-dynamic";

// The eXalt typeface. globals.css maps it to font-sans.
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });

const MENU = [
  { href: "/", label: "Home" },
  { href: "/apps", label: "Apps" },
  { href: "/my-apps", label: "My apps" },
  { href: "/requests", label: "Requests" },
  { href: "/leave", label: "Vacations" },
  { href: "/calendar", label: "Calendar" },
];

const ADMIN_MENU = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/access", label: "Access" },
  { href: "/admin/leave", label: "Leave" },
];

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const me = await getOptionalUser();
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <header className="border-b">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3">
            <Link href="/" className="text-lg font-bold">Hub</Link>
            {me && (
              <nav className="flex flex-wrap gap-3 text-sm">
                {MENU.map((m) => (
                  <Link key={m.href} href={m.href} className="text-muted-foreground hover:text-foreground">{m.label}</Link>
                ))}
                {isManager(me) && <span className="text-muted-foreground/50">|</span>}
                {isManager(me) &&
                  ADMIN_MENU.map((m) => (
                    <Link key={m.href} href={m.href} className="text-muted-foreground hover:text-foreground">{m.label}</Link>
                  ))}
              </nav>
            )}
            <div className="ml-auto">{me && <AccountMenu user={{ id: me.id, name: me.name, role: me.role }} />}</div>
          </div>
        </header>
        <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
      </body>
    </html>
  );
}
