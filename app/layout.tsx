import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});

const SITE_URL = "https://iamusamashahid.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Usama Shahid — Principal Software Engineer",
    template: "%s · Usama Shahid",
  },
  description:
    "Principal Software Engineer with 8 years building full-stack web applications. Design systems, React/Next.js & Angular front ends, Node/NestJS/Python back ends, and cloud.",
  keywords: [
    "Usama Shahid",
    "Principal Software Engineer",
    "Full-stack Engineer",
    "React",
    "Next.js",
    "Angular",
    "NestJS",
    "Design Systems",
  ],
  authors: [{ name: "Muhammad Usama Shahid" }],
  openGraph: {
    title: "Usama Shahid — Principal Software Engineer",
    description:
      "Full-stack engineer who designs systems and owns products end to end. Available for remote roles.",
    url: SITE_URL,
    siteName: "Usama Shahid",
    type: "website",
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${jbMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="relative z-[2] flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
