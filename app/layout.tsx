import "./globals.css";
import type { Metadata } from "next";
import VolkrynFooter from './VolkrynFooter';

const siteUrl = "https://veylonetworks2026.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Open Orbit | Meet beyond your usual circle.",
  description:
    "Join Open Orbit. Connect with entrepreneurs, build your professional network, message members, follow businesses and explore global business news.",
  applicationName: "Open Orbit",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Open Orbit",
    title: "Open Orbit | Meet beyond your usual circle.",
    description:
      "One network. Endless connections. Create a free Open Orbit account to connect, collaborate and grow.",
    locale: "en_IE",
    images: [{
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Official Open Orbit logo — Meet beyond your usual circle.",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Orbit | Meet beyond your usual circle.",
    description: "Connect with people. Build your professional network. Grow.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [{ url: "/icon?v=open-orbit-logo", type: "image/png", sizes: "192x192" }],
    shortcut: "/icon?v=open-orbit-logo",
    apple: [{ url: "/apple-icon?v=open-orbit-logo", type: "image/png", sizes: "180x180" }],
  },
  appleWebApp: {
    capable: true,
    title: "Open Orbit",
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}<VolkrynFooter /></body>
    </html>
  );
}
