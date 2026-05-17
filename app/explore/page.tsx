"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Compass, Sparkles, Wind, ArrowRight, Camera, Waves, TreePine, Landmark } from "lucide-react";
import Link from "next/link";
import { waLink } from "@/lib/site";

const categories = [
  { id: "all", name: "All", icon: Compass },
  { id: "wildlife", name: "Wildlife", icon: Sparkles },
  { id: "heritage", name: "Heritage", icon: Landmark },
  { id: "beach", name: "Beaches", icon: Waves },
  { id: "nature", name: "Nature", icon: TreePine },
];

const experiences = [
  {
    id: 1,
    category: "heritage",
    title: "Sigiriya Sunrise Hike",
    location: "Matale District",
    image: "https://www.atlasandboots.com/wp-content/uploads/2017/03/Sigiriya-Rock-Fortress-1.jpg",
    description: "Witness the first light of day from the summit of the ancient Lion Rock fortress.",
    tag: "Most Iconic"
  },
  {
    id: 2,
    category: "wildlife",
    title: "Yala Leopard Safari",
    location: "Southern Province",
    image: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?q=80&w=1000&auto=format&fit=crop",
    description: "Track the elusive Sri Lankan leopard through the dense scrublands of Yala.",
    tag: "High Adrenaline"
  },
  {
    id: 3,
    category: "beach",
    title: "Mirissa Blue Whale Watching",
    location: "Mirissa Bay",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1000&auto=format&fit=crop",
    description: "An unforgettable encounter with the largest mammals on Earth in the crystal clear Indian Ocean.",
    tag: "Nature's Giants"
  },
  {
    id: 4,
    category: "nature",
    title: "Nuwara Eliya Tea Plucking",
    location: "Central Highlands",
    image: "https://cdn.getyourguide.com/img/tour/017b537553734d5c20e17b65c17a646849583bca63c48bc70f3618c34b36d133.jpg/148.jpg",
    description: "Immerse yourself in the emerald tea estates and learn the art of picking the perfect tea leaves.",
    tag: "Authentic"
  },
  {
    id: 5,
    category: "heritage",
    title: "Kandy Esala Perahera",
    location: "Temple of the Tooth",
    image: "https://th.bing.com/th/id/R.dfc66d953b4f217b15c433c16ddd541e?rik=6iZH2JoBHWSOiw&riu=http%3a%2f%2ftravellingpearllanka.com%2fblog%2fwp-content%2fuploads%2f2014%2f05%2fkandy-esala-perahera.jpg&ehk=oCDPVie2zvwiqleJEJYCpVpKBYHKp4lneU5cgHnYz48%3d&risl=&pid=ImgRaw&r=0",
    description: "Experience the grandest cultural pageant in Asia with fire dancers and majestic elephants.",
    tag: "Cultural Peak"
  },
  {
    id: 6,
    category: "nature",
    title: "Nine Arch Bridge Walk",
    location: "Ella Highlands",
    image: "https://silverkris.singaporeair.com/wp-content/uploads/2023/11/Sri-Lanka-Hike_Shutterstock_1920w.jpg",
    description: "Walk across the architectural marvel hidden in the lush green valleys of Ella.",
    tag: "Insta-Famous"
  }
];

export default function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredExperiences = activeCategory === "all" 
    ? experiences 
    : experiences.filter(exp => exp.category === activeCategory);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://www.atlasandboots.com/wp-content/uploads/2017/03/Sigiriya-Rock-Fortress-1.jpg" 
            alt="Explore Sri Lanka" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-[1px]" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Soul of Ceylon</span>
            <h1 className="text-4xl md:text-8xl font-bold text-white mb-6 tracking-tighter">
              Explore the <span className="text-gold italic font-serif">Mystique</span>
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto font-medium leading-relaxed">
              Venture beyond the ordinary. Discover hidden gems and curated experiences tailored for the discerning traveler.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <div className="container mx-auto px-6 -mt-12 relative z-30">
        <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-2 md:p-3 shadow-2xl shadow-charcoal/5 flex flex-wrap justify-center gap-2 md:gap-3 border border-charcoal/5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm transition-all duration-300 ${
                  activeCategory === cat.id 
                    ? "bg-sunset text-white shadow-lg shadow-sunset/20" 
                    : "bg-white text-charcoal hover:bg-beige/20"
                }`}
              >
                <Icon size={18} />
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Experiences Grid */}
      <section className="container mx-auto px-6 mt-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-6 tracking-tight">
              Curated <span className="text-nature font-serif italic">Moments</span>
            </h2>
            <p className="text-charcoal/60 text-lg">
              Each experience is handpicked to showcase the authentic essence of Sri Lanka's heritage and natural beauty.
            </p>
          </div>
          <div className="flex items-center gap-2 text-gold font-bold uppercase tracking-widest text-sm">
            <Camera size={20} />
            <span>Capture the Unseen</span>
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredExperiences.map((exp) => (
              <motion.div
                layout
                key={exp.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative h-[30rem] md:h-[35rem] rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                <img 
                  src={exp.image} 
                  alt={exp.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-80" />
                
                <div className="absolute top-8 left-8">
                  <span className="bg-gold text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                    {exp.tag}
                  </span>
                </div>

                <div className="absolute bottom-10 left-10 right-10">
                  <div className="flex items-center gap-2 text-gold mb-3">
                    <MapPin size={16} />
                    <span className="text-sm font-bold uppercase tracking-widest">{exp.location}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-gold transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-white/70 mb-8 line-clamp-2 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                  <Link 
                    href="/packages"
                    className="inline-flex items-center gap-3 bg-white text-charcoal px-8 py-4 rounded-full font-bold hover:bg-gold hover:text-white transition-all transform md:translate-y-4 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    Experience Now
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Bottom CTA */}
      <section className="container mx-auto px-6 mt-32">
        <div className="relative rounded-[2.5rem] md:rounded-[4rem] overflow-hidden bg-sunset p-8 md:p-24 text-center">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
            <Sparkles className="absolute top-10 left-10 w-40 h-40" />
            <Wind className="absolute bottom-10 right-10 w-40 h-40" />
          </div>
          
          <h2 className="text-4xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
            Ready to Start Your <br /> 
            <span className="italic font-serif">Island Odyssey?</span>
          </h2>
          <p className="text-white/80 text-xl max-w-2xl mx-auto mb-12 font-medium">
            Let Omar Ceylon Tours craft a journey that resonates with your soul. Luxury vehicles, expert guides, and absolute comfort.
          </p>
          <Link 
            href={waLink("Hi, I want to consult an expert to plan my island odyssey.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-white text-sunset px-12 py-6 rounded-full text-lg font-bold hover:scale-105 transition-all shadow-2xl"
          >
            Consult Our Experts
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
      <div className="h-20" /> {/* Bottom Spacing */}
    </div>
  );
}
