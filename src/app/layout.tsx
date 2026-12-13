import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brant Auto King — Get a quote | Brantford, ON",
  description:
    "Request a repair quote from Brant Auto King in Brantford. Send photos of the damage and get a price without the DM back-and-forth.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Brant Auto King — Get a quote",
    description:
      "Mobile quote request for body work, paint, engine, and tires in Brantford, ON. Demo preview by Uptisement.",
    url: "https://adil-044.github.io/brantautoking-demo/",
    siteName: "Brant Auto King",
    locale: "en_CA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <head>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body className="antialiased metal-grain">{children}</body>
    </html>
  );
}
