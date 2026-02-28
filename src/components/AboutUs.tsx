// components/AboutUs.tsx
"use client";

import Image from "next/image";
import { CheckCircle, Users, Shield, Clock, Star, } from "lucide-react";

export default function AboutUs() {
  const features = [
    {
      icon: Users,
      title: "Expert Match-Day Drivers",
      description: "Professional, fully licensed drivers with deep knowledge of every World Cup host city's roads, stadium zones, and traffic management plans"
    },
    {
      icon: Shield,
      title: "Fully Insured & Compliant",
      description: "Comprehensive insurance and full compliance with transportation regulations across the USA, Canada, and Mexico for complete peace of mind"
    },
    {
      icon: Clock,
      title: "24/7 Service & Support",
      description: "Round-the-clock availability for bookings, support, and transportation across all 16 World Cup host cities throughout the tournament"
    },
    {
      icon: Star,
      title: "Consistently Highly Rated",
      description: "Excellent service recognised by thousands of fans, corporate groups, and sports delegations who trust us for major sporting events"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-white to-blue-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <span className="inline-flex items-center bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
                <CheckCircle className="h-4 w-4 mr-2" />
                Your Trusted World Cup Transport Partner
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Reliable Coach & Bus Hire for FIFA World Cup 2026
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                At <strong className="text-blue-600">World Cup Transport</strong>, we are dedicated to getting fans, groups, and delegations to every FIFA World Cup 2026 match safely and on time. The 2026 World Cup runs from June 11 to July 19 across 16 cities in three countries — and navigating match-day traffic, airport arrivals, and inter-city travel can be overwhelming. Our modern fleet and experienced drivers take care of everything, so you can focus on enjoying the world's biggest sporting event. Whether you need a minibus for a group of friends heading to MetLife Stadium or a full coach for a corporate hospitality program in Los Angeles, we have you covered.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">104</div>
                <div className="text-sm text-gray-600">World Cup Matches</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">16</div>
                <div className="text-sm text-gray-600">Host Cities Covered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">48</div>
                <div className="text-sm text-gray-600">Nations Competing</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-slide-up" style={{animationDelay: '0.2s'}}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/abtus.png"
                alt="World Cup Transport - Reliable coach and minibus hire for FIFA World Cup 2026 across USA, Canada and Mexico"
                width={600}
                height={400}
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 animate-pulse-slow">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">June 11 – July 19</p>
                  <p className="text-sm text-gray-600">Tournament Dates</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}