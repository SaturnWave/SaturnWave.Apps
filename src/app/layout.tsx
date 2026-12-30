import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Link from "next/link";
import { site } from "@/content/site";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.developer}: puzzle games for Android`, template: `%s · ${site.developer}` },
  description: `${site.developer} makes puzzle games for Android phones. Get them on Google Play, and find their privacy policies and support here.`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={figtree.className}>
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
              <g transform="rotate(-20 16 16)">
                <ellipse cx="16" cy="16" rx="14.5" ry="4.8" className="brand-ring" />
                <path d="M7.7 15.800a8.3 8.3 0 0 1 16.6 0z" className="brand-planet" />
                <path d="M8.2 19.300a8.3 8.3 0 0 0 15.6 0q-7.8 2.9-15.6 0z" className="brand-planet" />
              </g>
            </svg>
            {site.developer}
          </Link>
          <nav aria-label="Site">
            <Link href="/">Games</Link>
            <Link href="/support/">Support</Link>
          </nav>
        </header>
        <main className="page">{children}</main>
        <footer className="site-footer">
          <span>
            © {new Date().getFullYear()} {site.developer}
          </span>
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          <Link href="/support/">Support and privacy</Link>
          <span className="trademark">Google Play is a trademark of Google LLC.</span>
        </footer>
      </body>
    </html>
  );
}
