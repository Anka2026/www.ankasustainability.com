import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { resolveRequestLocale } from "@/lib/resolve-request-locale";

import "../styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ANKA Sustainability Consulting B.V.",
    template: "%s · ANKA Sustainability Consulting B.V.",
  },
  description:
    "Sustainability, compliance, and data-driven digital workspaces for modern enterprises.",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await resolveRequestLocale();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-page-canvas text-foreground">
        {children}
      </body>
    </html>
  );
}
