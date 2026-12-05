import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mitonexora.vercel.app"),
  title: "Nexora: Team Directory, Roles, and Deals in One Ledger",
  description:
    "Manage members, permissions, pipeline deals, and account access from a single operational workspace without jumping between tabs.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%230e0d0c'/><path d='M8 23V9l8 8 8-8v14' stroke='%23f4f1ea' stroke-width='2.4' fill='none' stroke-linecap='square' stroke-linejoin='miter'/></svg>",
  },
  openGraph: {
    title: "Nexora: Team Directory, Roles, and Deals in One Ledger",
    description:
      "Manage members, permissions, pipeline deals, and account access from a single operational workspace.",
    url: "https://mitonexora.vercel.app",
    siteName: "Nexora",
    type: "website",
    images: [
      {
        url: "/images/preview.jpg",
        width: 1200,
        height: 630,
        alt: "Nexora workspace interface preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexora: Team Directory, Roles, and Deals in One Ledger",
    description:
      "Manage members, permissions, pipeline deals, and account access from a single operational workspace.",
    images: ["/images/preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-canvas text-ink font-sans antialiased selection:bg-copper selection:text-paper-ink">
        {children}
      </body>
    </html>
  );
}
