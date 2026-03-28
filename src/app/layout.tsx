import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'PAMKI | Luxury Botanical Research Labs',
  description: 'Experience luxury skincare at its finest. PAMKI crafts premium, cold-pressed botanical oils through advanced laboratory research in Tunisia.',
  openGraph: {
    "title": "PAMKI | Luxury Botanical Research Labs",
    "description": "Experience luxury skincare at its finest. PAMKI crafts premium, cold-pressed botanical oils through advanced laboratory research.",
    "siteName": "PAMKI",
    "type": "website"
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
