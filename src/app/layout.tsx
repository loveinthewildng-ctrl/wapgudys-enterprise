import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://wapgudys-enterprise.vercel.app"),
  title: { default: "Wapgudys Enterprise | Connecting Commerce, Creativity and Digital Possibilities", template: "%s | Wapgudys Enterprise" },
  description: "A Nigerian-owned commercial enterprise connecting digital services, commerce, learning and distribution.",
  openGraph: {
    type: "website",
    siteName: "Wapgudys Enterprise",
    title: "Wapgudys Enterprise",
    description: "Connecting Commerce, Creativity and Digital Possibilities.",
    images: ["/assets/wapgudys-logo.svg"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader /><main>{children}</main><SiteFooter /></body></html>;
}
