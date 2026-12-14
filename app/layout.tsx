import "./globals.css";
import type { Metadata } from "next";

const siteUrl = "https://veylonetworks2026.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Open Headway | Progress through connection.",
  description:
    "Join Open Headway. Connect with entrepreneurs, build your professional network, message members, follow businesses and explore global business news.",
  applicationName: "Open Headway",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Open Headway",
    title: "Open Headway | Progress through connection.",
    description:
      "One network. Endless connections. Create a free Open Headway account to connect, collaborate and grow.",
    locale: "en_IE",
    images: [{
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "Official Open Headway logo — Progress through connection.",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Headway | Progress through connection.",
    description: "Connect with people. Build your professional network. Grow.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [{ url: "/icon?v=open-headway-logo", type: "image/png", sizes: "192x192" }],
    shortcut: "/icon?v=open-headway-logo",
    apple: [{ url: "/apple-icon?v=open-headway-logo", type: "image/png", sizes: "180x180" }],
  },
  appleWebApp: {
    capable: true,
    title: "Open Headway",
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
      <body>{children}</body>
    </html>
  );
}
