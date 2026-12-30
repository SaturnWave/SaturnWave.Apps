import type { Metadata } from "next";
import { Albert_Sans, Gabarito } from "next/font/google";
import Link from "next/link";
import { site } from "@/content/site";
import "./globals.css";

// next/font downloads both at build time and serves them from this site, so a visitor's browser never contacts Google.
const headingFont = Gabarito({ subsets: ["latin", "latin-ext"], variable: "--font-heading" });
const textFont = Albert_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-text" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.developer}: puzzle games for Android`, template: `%s · ${site.developer}` },
  description: `${site.developer} makes puzzle games for Android phones. Get them on Google Play, and find their privacy policies and support here.`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${textFont.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            {site.developer}
          </Link>
          <nav aria-label="Site">
            <Link href="/">Games</Link>
            <Link href="/support/">Support</Link>
          </nav>
        </header>
        <main>{children}</main>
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
