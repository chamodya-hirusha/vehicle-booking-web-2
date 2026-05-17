"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, Star, Calendar, ArrowRight, Heart, Share2, Info } from "lucide-react";
import Link from "next/link";

import { packageList } from "../../src/lib/data";


export default function PackagesPage() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="mb-20 max-w-3xl">
          <span className="text-lavender font-bold tracking-widest uppercase text-sm mb-4 block">Unforgettable Journeys</span>
          <h1 className="text-4xl md:text-7xl font-bold text-premium-dark tracking-tighter mb-8 leading-tight">
            Curated Sri Lankan <br />
            <span className="text-lavender">Travel Experiences</span>
          </h1>
          <p className="text-xl text-gray-500">
            From mist-covered mountains to turquoise beaches, our tour packages offer the perfect blend of adventure and luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {packageList.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col lg:flex-row group bg-charcoal/5 rounded-[2rem] md:rounded-[3rem] overflow-hidden hover:bg-white transition-all duration-500 border border-gray-100 hover:border-lavender/20 shadow-sm hover:shadow-xl"
            >
              <div className="w-full lg:w-2/5 aspect-[4/3] lg:aspect-auto lg:min-h-full overflow-hidden relative bg-gray-200">
                <img 
                  src={pkg.image} 
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=800&auto=format&fit=crop";
                  }}
                />
                <div className="absolute top-6 left-6 z-10">
                  <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-premium-dark shadow-sm">
                    {pkg.category}
                  </span>
                </div>
              </div>

              <div className="lg:w-3/5 p-6 md:p-8 lg:p-10 flex flex-col justify-between bg-white/50 lg:bg-transparent">

                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-premium-dark leading-tight group-hover:text-lavender transition-colors">
                      {pkg.title}
                    </h3>
                    <div className="flex gap-2">
                      <button className="p-2 bg-white rounded-xl text-gray-400 hover:text-red-500 transition-colors shadow-sm">
                        <Heart size={20} />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-6 mb-8">
                    <div className="flex items-center gap-2 text-gray-500 font-medium">
                      <Clock size={18} className="text-lavender" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 font-medium">
                      <Star size={18} className="text-gold fill-gold" />
                      <span>{pkg.rating} Rating</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {["Luxury Transportation", "Professional Guide", "Premium Accommodation", "Daily Breakfast"].map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-lavender" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between pt-6 md:pt-8 border-t border-gray-100 gap-6">
                  <div className="text-center sm:text-left">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Per Person</p>
                    <p className="text-2xl md:text-3xl font-bold text-premium-dark">${pkg.price}</p>
                  </div>
                  <Link 
                    href={`/packages/${pkg.id}`}
                    className="w-full sm:w-auto flex items-center justify-center gap-3 bg-lavender text-white px-8 py-4 rounded-2xl font-bold hover:bg-lavender/90 transition-all shadow-lg shadow-lavender/20"
                  >
                    View Itinerary
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
