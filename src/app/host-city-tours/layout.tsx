// app/host-city-tours/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FIFA World Cup 2026 Host City Tours | Sightseeing Coach Hire Between Matches",
  description: "Make the most of your FIFA World Cup 2026 trip with guided host city tours between matches. Private coach hire and minibus rental for sightseeing in New York, Los Angeles, Miami, Mexico City, Toronto, Vancouver, and all 16 host cities. Perfect for international fans exploring North America.",
  keywords: [
    "World Cup 2026 host city tours",
    "FIFA 2026 sightseeing coach hire",
    "World Cup New York city tour bus",
    "Los Angeles sightseeing FIFA 2026",
    "Miami city tour World Cup 2026",
    "Mexico City tour World Cup fans",
    "Toronto sightseeing World Cup 2026",
    "Vancouver city tour FIFA 2026",
    "Dallas city tour World Cup 2026",
    "Houston sightseeing FIFA fans",
    "Atlanta city tour World Cup 2026",
    "Seattle sightseeing FIFA 2026",
    "San Francisco tour World Cup",
    "Kansas City tour FIFA 2026",
    "Philadelphia city tour World Cup",
    "Boston sightseeing World Cup 2026",
    "Guadalajara city tour FIFA 2026",
    "Monterrey sightseeing World Cup",
    "international fan city tour North America",
    "private coach hire sightseeing FIFA 2026",
    "World Cup day trip coach hire",
    "inter-city travel World Cup 2026"
  ],
  openGraph: {
    title: "FIFA World Cup 2026 Host City Tours | Sightseeing Coach Hire",
    description: "Explore all 16 FIFA World Cup 2026 host cities with private coach hire and guided sightseeing tours between matches across the USA, Canada, and Mexico.",
    type: "website",
    url: "/host-city-tours",
  }
};

export default function TransferLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}