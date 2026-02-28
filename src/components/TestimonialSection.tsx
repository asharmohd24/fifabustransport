// components/TestimonialSection.tsx
"use client";
import { Star } from "lucide-react";
import { useState } from 'react';

export default function TestimonialSection() {
  const testimonials = [
    {
      key: 'fans',
      name: "Carlos & Maria Reyes",
      role: "Football Fans, Traveling from Mexico to New York for the Final",
      avatar: "avatar1",
      message: "We booked a minibus from our hotel to MetLife Stadium for the final. The driver was waiting for us exactly on time, knew every shortcut, and even had a cooler on board. Getting back after the game was just as smooth. Absolutely worth it.",
    },
    {
      key: 'fans',
      name: "James O'Brien",
      role: "Ireland Supporters Club, Boston",
      avatar: "avatar2",
      message: "We had 22 people heading to Gillette Stadium for a group stage match. World Cup Transport had a coach ready for us with flags already on the seats. Everyone arrived together, nobody got lost, and the driver waited for us after the final whistle. Perfect service.",
    },
    {
      key: 'fans',
      name: "Amara Diallo",
      role: "Senegal Fan, Traveling from London to Miami",
      avatar: "avatar3",
      message: "Landed at Miami International and the driver was already there holding a sign with my name. Straight to the hotel, then to Hard Rock Stadium the next day without any stress. As an international visitor who doesn't know the city, this kind of service is priceless.",
    },
    {
      key: 'corporate',
      name: "Rachel Hoffman",
      role: "Hospitality Director, Global Sponsor Group – Dallas",
      avatar: "avatar4",
      message: "We managed transport for 60 VIP guests across three match days at AT&T Stadium. World Cup Transport coordinated everything — hotel pickups at different times, stadium drop-offs, and a late-night return after the Round of 16. Flawless from start to finish.",
    },
    {
      key: 'corporate',
      name: "David Nguyen",
      role: "Operations Manager, Media Delegation – Los Angeles",
      avatar: "avatar5",
      message: "Our broadcast team needed eight vehicles across five days of matches at SoFi Stadium. The coaches were spotless, the drivers professional, and every pickup was on time despite the traffic chaos around the stadium. We'll be using them again for the knockout rounds.",
    },
    {
      key: 'corporate',
      name: "Sophie Laurent",
      role: "Event Manager, Corporate Hospitality – New York/New Jersey",
      avatar: "avatar6",
      message: "Planning ground transport for a corporate hospitality program across multiple MetLife Stadium match days was genuinely complex. The team at World Cup Transport handled it all — different pickup locations, staggered timing, special requests. They made us look good in front of our clients.",
    },
    {
      key: 'groups',
      name: "Ahmed Al-Rashidi",
      role: "Tour Organiser, International Fan Group – Houston",
      avatar: "avatar7",
      message: "I organised transport for 35 fans from Saudi Arabia attending the Group Stage in Houston. The driver spoke some Arabic, knew where to go, and was patient with our group. We even did a city tour between matches. Highly recommend for international visitors who want a smooth experience.",
    },
    {
      key: 'groups',
      name: "Priya Sharma",
      role: "Family Group Travel, Atlanta",
      avatar: "avatar8",
      message: "We were a mixed group of 14 — adults and kids — heading to Mercedes-Benz Stadium. The coach was immaculate, the kids loved it, and we didn't have to worry about parking or traffic. Getting picked up after the match directly from the exit made everything so much easier.",
    },
    {
      key: 'groups',
      name: "Tom & Lisa Mackenzie",
      role: "Supporters Club Organiser, Following Team Across Multiple Cities",
      avatar: "avatar9",
      message: "We followed our team from Vancouver to Seattle to San Francisco. World Cup Transport organised coaches in each city so we always had reliable transport waiting. The consistency and communication across three different cities really impressed us. Would book again without hesitation.",
    },
  ];

  const categories = ['fans', 'corporate', 'groups'];
  const [active, setActive] = useState(categories[0]);
  const filtered = testimonials.filter(t => t.key === active);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <div className="flex flex-col items-center mb-12">
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4 shadow-sm">
            Real Stories from World Cup Travelers
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Fans Are Saying About Our World Cup Transport
          </h2>
          <p className="text-gray-600 max-w-2xl text-lg">
            From group stage games to the Final at MetLife Stadium, here is what fans, corporate groups, and travel organisers are saying about traveling with World Cup Transport.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-12 flex justify-center gap-4 flex-wrap">
          {categories.map(key => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`px-6 py-3 rounded-full transition-all duration-300 focus:outline-none border transform hover:-translate-y-1 ${
                active === key 
                ? 'bg-blue-600 text-white border-blue-600 shadow-lg' 
                : 'bg-white text-gray-600 border-gray-300 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 shadow-sm'
              }`}
            >
              {key === 'fans' ? 'Football Fans' : key === 'corporate' ? 'Corporate & VIP' : 'Fan Groups & Tours'}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filtered.map((t, idx) => (
            <div 
              key={idx} 
              className="flex flex-col bg-white rounded-2xl shadow-lg p-8 text-left h-full transform hover:-translate-y-2 transition-all duration-300 border border-gray-100 hover:shadow-xl"
            >
              {/* Testimonial Text */}
              <p className="text-gray-700 mb-6 flex-grow text-lg leading-relaxed italic">
                {`"${t.message}"`}
              </p>
              
              {/* Stars */}
              <div className="flex mb-6">
                {Array(5).fill(0).map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>
              
              {/* Author Info */}
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-100">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                  {t.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-lg">{t.name}</p>
                  <p className="text-gray-600 text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Rating Badge */}
        <div className="mt-16">
          <div className="inline-flex items-center space-x-4 bg-white rounded-2xl shadow-lg px-8 py-4 border border-gray-100">
            <div className="text-right">
              <div className="text-3xl font-bold text-gray-900">4.9/5</div>
              <div className="text-gray-600 text-sm">Average Rating</div>
            </div>
            <div className="flex">
              {Array(5).fill(0).map((_, i) => (
                <Star key={i} className="h-7 w-7 text-yellow-400 fill-current" />
              ))}
            </div>
            <div className="text-left">
              <div className="font-semibold text-gray-900">1200+ Reviews</div>
              <div className="text-gray-600 text-sm">Trusted Across North America</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}