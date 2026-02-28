// app/corporate/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate & VIP Transport FIFA World Cup 2026 | Executive Coach Hire",
  description: "Premium corporate and VIP transportation for the FIFA World Cup 2026. Executive coach hire and luxury minibus rental for sponsors, delegations, media teams, and corporate hospitality groups across all 16 host cities. Multi-day itineraries, dedicated chauffeurs, and end-to-end logistics management.",
  keywords: [
    "corporate transport FIFA World Cup 2026",
    "VIP transport World Cup 2026",
    "executive coach hire FIFA 2026",
    "World Cup corporate hospitality transport",
    "FIFA 2026 sponsor group transport",
    "World Cup media delegation transport",
    "VIP minibus hire World Cup USA",
    "corporate World Cup transport New York",
    "executive shuttle FIFA 2026 Los Angeles",
    "World Cup hospitality group coach hire",
    "FIFA 2026 delegation transport",
    "corporate bus hire World Cup Dallas",
    "VIP group transport World Cup Miami",
    "luxury coach hire FIFA 2026",
    "World Cup executive transfer service",
    "FIFA 2026 corporate event transport",
    "multi-city World Cup corporate package",
    "World Cup VIP shuttle Canada",
    "FIFA 2026 business group transport Mexico"
  ],
  openGraph: {
    title: "Corporate & VIP Transport FIFA World Cup 2026 | Executive Coach Hire",
    description: "Premium executive coach hire and VIP transport solutions for corporate groups, sponsors, and delegations at all FIFA World Cup 2026 host cities.",
    type: "website",
    url: "/corporate",
  }
};

export default function CorporateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}