// app/match-day-transport/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Match Day Transport FIFA World Cup 2026 | Stadium Coach & Bus Hire",
  description: "Skip the traffic and parking chaos on match day. Book direct coach and bus hire to all FIFA World Cup 2026 stadiums across the USA, Canada, and Mexico. Pre-match pickup and post-match return — covering MetLife Stadium, AT&T Stadium, SoFi Stadium, Hard Rock Stadium, and all 16 host venues.",
  keywords: [
    "match day transport FIFA World Cup 2026",
    "World Cup stadium shuttle bus",
    "FIFA 2026 match day coach hire",
    "MetLife Stadium transport New Jersey",
    "SoFi Stadium shuttle Los Angeles",
    "AT&T Stadium transport Dallas",
    "Hard Rock Stadium shuttle Miami",
    "Mercedes-Benz Stadium transport Atlanta",
    "NRG Stadium shuttle Houston",
    "Arrowhead Stadium transport Kansas City",
    "Gillette Stadium shuttle Boston",
    "Lincoln Financial Field transport Philadelphia",
    "Lumen Field shuttle Seattle",
    "Levi's Stadium transport San Francisco",
    "BMO Field shuttle Toronto",
    "BC Place transport Vancouver",
    "Estadio Azteca shuttle Mexico City",
    "Estadio Akron transport Guadalajara",
    "Estadio BBVA shuttle Monterrey",
    "World Cup stadium coach hire 2026",
    "FIFA fan bus hire 2026",
    "World Cup group transport USA"
  ],
  openGraph: {
    title: "Match Day Transport FIFA World Cup 2026 | Stadium Coach & Bus Hire",
    description: "Direct coach and bus hire to all FIFA World Cup 2026 stadiums. Pre-match pickup and post-match return across all 16 host cities.",
    type: "website",
    url: "/match-day-transport",
  }
};

export default function SchoolTripsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}