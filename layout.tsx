import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IPO Pulse India | IPO GMP, Upcoming IPOs & Allotment",
  description: "Track Indian IPOs, grey market premium indicators, issue dates, subscription status and allotment information.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}