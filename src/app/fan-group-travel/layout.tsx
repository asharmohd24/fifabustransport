// app/shuttle-services/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fan Group Travel FIFA World Cup 2026 | Supporters Club Coach Hire",
  description: "Keep your group together throughout the FIFA World Cup 2026. Book dedicated coach hire and minibus rental for supporters clubs, fan groups, and travel parties following their team across multiple host cities. Hotel to stadium, city to city — we handle all the logistics so you focus on the football.",
  keywords: [
    "fan group transport FIFA World Cup 2026",
    "supporters club bus hire World Cup",
    "World Cup 2026 group coach hire",
    "FIFA fan travel package 2026",
    "World Cup supporters travel USA",
    "group minibus hire World Cup 2026",
    "football fan bus hire FIFA 2026",
    "World Cup group shuttle service",
    "supporters club transport New York 2026",
    "fan group coach hire Los Angeles World Cup",
    "World Cup group travel Miami",
    "FIFA 2026 group transport Dallas",
    "football supporters transport Atlanta",
    "World Cup fan group Seattle",
    "supporters travel package Toronto 2026",
    "fan group coach hire Vancouver",
    "World Cup travel group Mexico City",
    "FIFA 2026 inter-city fan travel",
    "multi-city fan group transport 2026",
    "World Cup trip group booking bus"
  ],
  openGraph: {
    title: "Fan Group Travel FIFA World Cup 2026 | Supporters Club Coach Hire",
    description: "Dedicated coach hire and minibus rental for supporters clubs and fan groups following their team across all FIFA World Cup 2026 host cities.",
    type: "website",
    url: "/shuttle-services",
  }
};

export default function ShuttleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}