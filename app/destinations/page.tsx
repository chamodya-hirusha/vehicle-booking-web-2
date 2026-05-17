"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Compass, Thermometer, Wind, CloudSun, ArrowRight } from "lucide-react";
import Link from "next/link";

const destinations = [
  { id: 1, name: "Ella", title: "The Mist-Covered Mountains", image: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?q=80&w=1000&auto=format&fit=crop", weather: "22°C", tags: ["Mountains", "Hiking", "Mist"] },
  { id: 2, name: "Mirissa", title: "The Golden Coastal Paradise", image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1000&auto=format&fit=crop", weather: "30°C", tags: ["Beach", "Surfing", "Whales"] },
  { id: 3, name: "Sigiriya", title: "The Ancient Lion Rock", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/1280px-Sigiriya_%28141688197%29.jpeg", weather: "28°C", tags: ["History", "Ancient", "Views"] },
  { id: 4, name: "Yala", title: "The Kingdom of Leopards", image: "https://i.pinimg.com/originals/2b/7d/35/2b7d3536a59fd5b10ead731e4710e98b.jpg", weather: "32°C", tags: ["Wildlife", "Safari", "Nature"] },
  { id: 5, name: "Kandy", title: "The Sacred Hill Capital", image: "https://cdn.getyourguide.com/img/location/5c83eaac2b43a.jpeg/88.jpg", weather: "24°C", tags: ["Culture", "Buddhism", "Lakes"] },
  { id: 6, name: "Galle", title: "The Colonial Fort City", image: "https://images.unsplash.com/photo-1586716246419-5d2788e99351?q=80&w=1000&auto=format&fit=crop", weather: "29°C", tags: ["Colonial", "Architecture", "Ocean"] },
];


export default function DestinationsPage() {
  return (
    <div className="pt-32 pb-24 bg-sand">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-ocean font-bold tracking-widest uppercase text-sm mb-4 block">Explore the Island</span>
          <h1 className="text-5xl md:text-8xl font-bold text-premium-dark tracking-tighter mb-8">
            Iconic <span className="text-ocean">Destinations</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            From ancient ruins to tropical coastlines, discover the diverse beauty of Sri Lanka's most famous locations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[40rem] rounded-[3rem] overflow-hidden shadow-2xl cursor-pointer"
            >
              <div className="absolute inset-0 bg-gray-200">
                <img 
                  src={dest.image} 
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />

              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute top-8 left-8 flex items-center gap-3 glass p-4 rounded-3xl text-white">
                <CloudSun size={24} className="text-ocean" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest opacity-60">Weather</p>
                  <p className="text-sm font-bold">{dest.weather}</p>
                </div>
              </div>

              <div className="absolute bottom-10 left-10 right-10">
                <div className="flex gap-2 mb-4">
                  {dest.tags.map((tag, idx) => (
                    <span key={idx} className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-4xl font-bold text-white mb-2">{dest.name}</h3>
                <p className="text-white/70 text-lg mb-8 font-medium italic">{dest.title}</p>
                
                <Link 
                  href={`/destinations/${dest.name.toLowerCase()}`}
                  className="inline-flex items-center gap-3 bg-white text-premium-dark px-8 py-4 rounded-full font-bold group-hover:bg-ocean group-hover:text-white transition-all transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  Explore {dest.name}
                  <ArrowRight size={20} />
                </Link>
              </div>

              {/* Animated Corner Ornament */}
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-ocean/20 rounded-full blur-3xl group-hover:bg-ocean/40 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
