import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const siteUrl = "https://wapgudys-enterprise.vercel.app";
const siteTitle = "Wapgudys Enterprise | Digital Services, Commerce & Business Solutions";
const siteDescription = "Wapgudys Enterprise is a Nigerian business connecting digital services, creative solutions, commerce, learning and distribution.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Wapgudys Enterprise",
  title: { default: siteTitle, template: "%s | Wapgudys Enterprise" },
  description: siteDescription,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/assets/wapgudys-logo.svg", type: "image/svg+xml" }],
    shortcut: ["/assets/wapgudys-logo.svg"]
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "Wapgudys Enterprise",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Wapgudys Enterprise — Digital Services, Commerce and Business Solutions" }]
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/twitter-image", alt: "Wapgudys Enterprise — Digital Services, Commerce and Business Solutions" }]
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-NG"><body><SiteHeader /><main>{children}</main><SiteFooter /></body></html>;
}
