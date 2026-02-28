// app/layout.tsx
import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { Toaster } from "sonner";

const jostSans = Jost({
  variable: "--font-jost-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "World Cup Transport 2026 | FIFA World Cup Bus & Coach Hire Across North America",
    template: "%s | World Cup Transport 2026"
  },
  description: "Official FIFA World Cup 2026 transport provider. Book coach hire, minibus rental, airport transfers, and match-day shuttles across all 16 host cities in the USA, Canada, and Mexico. Professional drivers, modern fleet, 24/7 support — June 11 to July 19, 2026.",
  keywords: [
    "FIFA World Cup 2026 transport",
    "World Cup 2026 bus hire",
    "World Cup 2026 coach rental",
    "match day transport FIFA 2026",
    "World Cup shuttle bus USA",
    "FIFA 2026 airport transfers",
    "group transport World Cup 2026",
    "World Cup 2026 host cities transport",
    "MetLife Stadium transport",
    "SoFi Stadium shuttle bus",
    "AT&T Stadium transport Dallas",
    "Hard Rock Stadium transport Miami",
    "Mercedes-Benz Stadium shuttle Atlanta",
    "World Cup fan transport North America",
    "FIFA 2026 coach hire New York",
    "World Cup 2026 Los Angeles transport",
    "World Cup bus hire Canada",
    "World Cup transport Mexico City",
    "Toronto World Cup shuttle",
    "Vancouver World Cup transport"
  ],
  openGraph: {
    title: "World Cup Transport 2026 | FIFA World Cup Bus & Coach Hire",
    description: "Reliable coach hire, minibus rental, and match-day shuttle services for fans and groups at all 16 FIFA World Cup 2026 host cities across the USA, Canada, and Mexico.",
    type: "website",
    locale: "en_US",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${jostSans.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
        
        <Toaster 
          position="top-right"
          expand={false}
          richColors
          closeButton
          duration={4000}
          theme="light"
        />
      </body>
    </html>
  );
}