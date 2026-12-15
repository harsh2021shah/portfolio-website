import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";
import { DM_Sans, Inter } from "next/font/google";
import "@/styles/bootstrap.min.css";
import "@/styles/theme.css";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm_sans" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | I help you build digital products`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "./" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName: site.name,
    images: [{ url: "/images/share.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`}>
      <body id="top">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="page-wrapper">
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </div>
        <Reveal />
      </body>
    </html>
  );
}
