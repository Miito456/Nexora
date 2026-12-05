import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nexora — Everything your team, in one place",
  description: "Manage members, permissions, activity, and account states without jumping between screens.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%23111'/><path d='M9 22V10l7 7 7-7v12' stroke='white' stroke-width='2.4' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>",
  },
  openGraph: {
    title: "Nexora — Everything your team, in one place",
    description: "Manage members, permissions, activity, and account states without jumping between screens.",
    url: "https://nexora.io",
    siteName: "Nexora",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className="bg-[#0c0b0b] text-[#f5f4f2] antialiased selection:bg-[#f5f4f2] selection:text-[#0c0b0b]">
        {children}
      </body>
    </html>
  );
}
