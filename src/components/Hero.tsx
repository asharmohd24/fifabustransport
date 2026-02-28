// components/Hero.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Users, Bus, Star, Shield, Clock, Phone, } from "lucide-react";
import QuoteModal from "@/components/QuoteModal";

export default function Hero() {
  const [] = useState({
    pickup: "",
    destination: "",
    date: "",
    passengers: ""
  });

  const features = [
    { icon: Shield, text: "Licensed & Insured" },
    { icon: Clock, text: "On-Time Guaranteed" },
    { icon: Users, text: "Professional Drivers" },
    { icon: Star, text: "5-Star Rated" }
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-20 -translate-y-48 translate-x-48 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-20 -translate-x-48 translate-y-48 animate-pulse"></div>
      
      {/* Floating Bubbles */}
      <div className="absolute top-20 left-10 w-6 h-6 bg-blue-300 rounded-full opacity-30 animate-bounce"></div>
      <div className="absolute top-40 right-20 w-8 h-8 bg-indigo-300 rounded-full opacity-40 animate-bounce" style={{animationDelay: '0.5s'}}></div>
      <div className="absolute bottom-40 left-20 w-10 h-10 bg-blue-400 rounded-full opacity-20 animate-bounce" style={{animationDelay: '1s'}}></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        {/* Header Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-semibold shadow-sm animate-fade-in">
                <Bus className="h-4 w-4 mr-2" />
                Official FIFA World Cup 2026 Transport Partner
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight animate-slide-up">
                FIFA World Cup 2026
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600"> Bus & Coach </span>
                Transport
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl leading-relaxed animate-slide-up" style={{animationDelay: '0.2s'}}>
                Get to every World Cup match without the stress. World Cup Transport provides safe, reliable, and comfortable group bus and coach hire for fans, corporate groups, and delegations traveling to FIFA World Cup 2026 matches across the United States, Canada, and Mexico. We cover all 16 host cities — from MetLife Stadium in New York to Estadio Azteca in Mexico City — so your journey is as exciting as the game.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 max-w-md animate-slide-up" style={{animationDelay: '0.4s'}}>
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2 text-gray-600 group">
                  <div className="p-2 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                    <feature.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up" style={{animationDelay: '0.6s'}}>
              <QuoteModal />
              <a 
                href="tel:+442038343211"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group"
              >
                <Phone className="h-5 w-5 mr-2 group-hover:animate-pulse" />
                Call +44 203 834 3211
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-8 animate-fade-in" style={{animationDelay: '0.8s'}}>
              <div className="flex items-center space-x-2 text-gray-600 bg-white px-4 py-2 rounded-lg shadow-sm">
                <div className="relative">
                  <Users className="h-6 w-6 text-blue-600" />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                </div>
                <span className="text-sm font-medium">Serving All 16 Host Cities</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600 bg-white px-4 py-2 rounded-lg shadow-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">24/7 Available</span>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative animate-float">
            <div className="relative z-10">
              <Image
                src="/images/bus-hire-transparent.png"
                width={600}
                height={500}
                alt="FIFA World Cup 2026 Coach and Bus Transport - World Cup Transport"
                className="w-full h-auto transform hover:scale-105 transition-transform duration-700"
                priority
              />
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-7 -left-4 bg-white rounded-2xl shadow-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-300 border border-gray-100 animate-pulse-slow">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">104</p>
                  <p className="text-sm text-gray-600">Matches to Attend</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -right-4 bg-white rounded-2xl shadow-2xl p-6 transform -rotate-3 hover:rotate-0 transition-transform duration-300 border border-gray-100 animate-pulse-slow" style={{animationDelay: '1s'}}>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">16</p>
                  <p className="text-sm text-gray-600">Host Cities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}