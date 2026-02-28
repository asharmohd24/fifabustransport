// src/app/corporate-vip/page.tsx
"use client";

import { useState } from "react";
import Breadcrumbs from "../../components/Breadcrumbs";
import TestimonialSection from "../../components/TestimonialSection";
import FinalCta from "../../components/FinalCtaSection";
import QuoteModal from "@/components/QuoteModal";
import {
  Shield,
  Users,
  MapPin,
  Clock,
  Star,
  CheckCircle,
  Building2,
  Wifi,
  Target,
  Briefcase,
} from "lucide-react";
import Image from "next/image";

const corporate = {
  title: "Corporate &",
  span: "VIP Transport",
  subTitle:
    "Premium coach hire for sponsors, delegations, media teams, and corporate hospitality groups at the FIFA World Cup 2026. Executive comfort, multi-city logistics, and a dedicated account manager — across all 16 host cities.",
  image: "/images/corporate3.png",
};

const corporateDetail = {
  h2: "Executive Coach Hire for FIFA World Cup 2026",
  title:
    "World Cup Transport provides premium executive transport for corporate groups, sponsors, and VIP delegations attending the FIFA World Cup 2026. From single-city hospitality shuttles to full multi-city itineraries across the USA, Canada, and Mexico, we handle every detail — punctual drivers, luxury vehicles, and a dedicated account manager from booking to final drop-off.",
  features: [
    "Dedicated account manager for end-to-end event coordination",
    "Onboard WiFi, power outlets, and premium business amenities",
    "Real-time GPS tracking and live journey updates",
    "Professional, uniformed chauffeurs familiar with all 16 host city stadium zones",
    "Optional branded vehicles for sponsor and corporate visibility",
    "Transparent, all-inclusive pricing with no hidden fees",
  ],
  images: [
    { image: "/images/corporate2.png" },
    { image: "/images/corporate1.png" },
  ],
};

// Corporate-specific features
const corporateFeatures = [
  {
    icon: Building2,
    title: "VIP & Sponsor Groups",
    description:
      "Luxury coaches for sponsors, corporate hospitality guests, and high-profile delegations at all World Cup venues",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    icon: Wifi,
    title: "Business Amenities",
    description:
      "Stay productive between venues with WiFi, charging ports, and comfortable executive seating onboard",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    icon: Target,
    title: "Punctual & Reliable",
    description:
      "Guaranteed on-time arrivals for hospitality events, media commitments, and multi-city match schedules",
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    icon: Briefcase,
    title: "Dedicated Account Manager",
    description:
      "One point of contact handling all bookings, itinerary changes, and last-minute requests throughout the tournament",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
];

const corporateDestinations = [
  "MetLife Stadium — New York / New Jersey",
  "SoFi Stadium — Los Angeles",
  "AT&T Stadium — Dallas",
  "Hard Rock Stadium — Miami",
  "NRG Stadium — Houston",
  "Mercedes-Benz Stadium — Atlanta",
  "BMO Field — Toronto & BC Place — Vancouver",
  "Estadio Azteca — Mexico City",
];

export default function Corporate() {
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <>
      <Breadcrumbs
        crumbs={[{ name: "Home", href: "/" }, { name: "Corporate & VIP" }]}
      />

      {/* Hero Section - Matching Website Design */}
      <section className="relative min-h-[80vh] bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 -translate-y-48 translate-x-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-20 -translate-x-48 translate-y-48"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-5 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 text-center lg:text-left">
              <div className="space-y-6">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-semibold shadow-sm animate-fade-in">
                  <Building2 className="h-4 w-4 mr-2" />
                  FIFA World Cup 2026 Corporate & VIP Transport
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight animate-slide-up">
                  {corporate.title}{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                    {corporate.span}
                  </span>
                </h1>
                <p
                  className="text-xl text-gray-600 max-w-2xl leading-relaxed animate-slide-up"
                  style={{ animationDelay: "0.2s" }}
                >
                  {corporate.subTitle}
                </p>
              </div>

              {/* Quick Stats */}
              <div
                className="grid grid-cols-3 gap-6 max-w-md animate-slide-up"
                style={{ animationDelay: "0.4s" }}
              >
                <div className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm">
                  <div className="text-2xl font-bold text-blue-600">16</div>
                  <div className="text-sm text-gray-600">Host Cities</div>
                </div>
                <div className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm">
                  <div className="text-2xl font-bold text-green-600">99%</div>
                  <div className="text-sm text-gray-600">On-time Rate</div>
                </div>
                <div className="text-center p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm">
                  <div className="text-2xl font-bold text-purple-600">39</div>
                  <div className="text-sm text-gray-600">Days of Service</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up"
                style={{ animationDelay: "0.6s" }}
              >
                <QuoteModal />
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative animate-float">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-700">
                <Image
                  src={corporate.image}
                  width={600}
                  height={500}
                  alt="Corporate and VIP coach hire for FIFA World Cup 2026 — executive group transport across host cities"
                  className="w-full h-auto"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-2xl p-4 transform rotate-3 hover:rotate-0 transition-transform duration-300 border border-gray-100 animate-pulse-slow z-20">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <Wifi className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">WiFi</p>
                    <p className="text-sm text-gray-600">Enabled</p>
                  </div>
                </div>
              </div>

              <div
                className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-2xl p-4 transform -rotate-3 hover:rotate-0 transition-transform duration-300 border border-gray-100 animate-pulse-slow z-20"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Target className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">99%</p>
                    <p className="text-sm text-gray-600">On-time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/10 to-indigo-500/10"></div>
        <div className="absolute top-10 right-10 w-64 h-64 bg-blue-200 rounded-full opacity-10 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 animate-slide-up">
            <span className="inline-flex items-center bg-white/80 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold shadow-sm mb-6">
              <Star className="h-4 w-4 mr-2" />
              Why Choose Our Corporate & VIP World Cup Transport
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Built for{" "}
              <span className="text-blue-600">Executive World Cup Groups</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Premium coach hire and executive transport for sponsors, delegations, and corporate hospitality groups across all 16 FIFA World Cup 2026 host cities in the USA, Canada, and Mexico.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {corporateFeatures.map((feature, index) => (
              <div
                key={feature.title}
                onMouseEnter={() => setActiveFeature(index)}
                className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-200 transition-all duration-500 transform hover:-translate-y-2 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-center mb-4">
                  <div
                    className={`p-4 ${feature.bgColor
                      } rounded-2xl transition-all duration-300 ${activeFeature === index
                        ? "scale-110 ring-2 ring-blue-200"
                        : ""
                      }`}
                  >
                    <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Content Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="space-y-8 animate-slide-up">
              <div className="space-y-6">
                <span className="inline-flex items-center bg-white/80 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
                  <Building2 className="h-4 w-4 mr-2" />
                  Executive World Cup Transport Solutions
                </span>
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  {corporateDetail.h2}
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {corporateDetail.title}
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 gap-4">
                {corporateDetail.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mt-1">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{feature}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Popular Destinations */}
              <div className="pt-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Key Venues & Stadiums We Cover
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {corporateDestinations.map((destination, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-2 text-gray-600"
                    >
                      <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0" />
                      <span className="text-sm">{destination}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Images */}
            <div
              className="relative animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="space-y-6">
                {corporateDetail.images.map((img, index) => (
                  <div
                    key={index}
                    className={`relative rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-[1.02] ${index === 1 ? "rotate-1" : "-rotate-1"
                      } hover:rotate-0`}
                  >
                    <Image
                      src={img.image}
                      alt={`Corporate and VIP World Cup transport ${index + 1} — executive coach hire across host cities`}
                      width={600}
                      height={400}
                      className="w-full h-auto"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                ))}
              </div>

              {/* Floating Info Card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 animate-pulse-slow">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Clock className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">24/7</p>
                    <p className="text-sm text-gray-600">VIP Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="space-y-6 animate-slide-up">
            <div className="inline-flex items-center bg-white/80 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
              <Briefcase className="h-4 w-4 mr-2" />
              Planning Corporate Travel for the World Cup?
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Premium Transport for{" "}
              <span className="text-blue-600">Your World Cup Group</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get a custom quote for executive coach hire and VIP transport across all 16 FIFA World Cup 2026 host cities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <QuoteModal />
              <a
                href="tel:+442038343211"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105 group"
              >
                <Building2 className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                Call for Corporate & VIP Quotes
              </a>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-6 mt-12">
            <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm">
              <Shield className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="font-semibold text-gray-900">Fully Insured</div>
            </div>
            <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="font-semibold text-gray-900">
                Professional Drivers
              </div>
            </div>
            <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm">
              <Star className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
              <div className="font-semibold text-gray-900">4.9/5 Rated</div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection />
      <FinalCta />
    </>
  );
}