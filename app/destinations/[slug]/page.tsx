"use client";

import React from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, Compass, Thermometer, ArrowRight, Camera, Waves, TreePine, Landmark, Star, Clock, Sparkles } from "lucide-react";
import Link from "next/link";
import { waLink } from "../../../src/lib/site";

const destinations = [
  { 
    id: 1, 
    slug: "ella",
    name: "Ella", 
    title: "The Mist-Covered Mountains", 
    image: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?q=80&w=1000&auto=format&fit=crop", 
    weather: "22°C", 
    tags: ["Mountains", "Hiking", "Mist"],
    description: "Ella is a small town in the Badulla District of Uva Province, Sri Lanka. It is approximately 200 kilometres east of Colombo and is situated at an elevation of 1,041 metres above sea level. The area has a rich bio-diversity, dense with numerous varieties of flora and fauna.",
    activities: ["Nine Arch Bridge Walk", "Little Adam's Peak Hike", "Ravana Falls Visit", "Tea Factory Tour"]
  },
  { 
    id: 2, 
    slug: "mirissa",
    name: "Mirissa", 
    title: "The Golden Coastal Paradise", 
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1000&auto=format&fit=crop", 
    weather: "30°C", 
    tags: ["Beach", "Surfing", "Whales"],
    description: "Mirissa is a small town on the south coast of Sri Lanka, located in the Matara District of the Southern Province. It is a popular tourist destination, known for its beautiful beaches, surfing, and whale watching.",
    activities: ["Blue Whale Watching", "Surfing at Weligama", "Coconut Tree Hill", "Parrot Rock Hike"]
  },
  { 
    id: 3, 
    slug: "sigiriya",
    name: "Sigiriya", 
    title: "The Ancient Lion Rock", 
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/1280px-Sigiriya_%28141688197%29.jpeg", 
    weather: "28°C", 
    tags: ["History", "Ancient", "Views"],
    description: "Sigiriya or Sinhagiri is an ancient rock fortress located in the northern Matale District near the town of Dambulla in the Central Province, Sri Lanka. It is a site of historical and archaeological significance that is dominated by a massive column of rock nearly 200 metres high.",
    activities: ["Lion Rock Climb", "Pidurangala Sunset", "Village Safari", "Dambulla Cave Temple"]
  },
  { 
    id: 4, 
    slug: "yala",
    name: "Yala", 
    title: "The Kingdom of Leopards", 
    image: "https://i.pinimg.com/originals/2b/7d/35/2b7d3536a59fd5b10ead731e4710e98b.jpg", 
    weather: "32°C", 
    tags: ["Wildlife", "Safari", "Nature"],
    description: "Yala National Park is the most visited and second largest national park in Sri Lanka, bordering the Indian Ocean, in the Southeast of the island. Its 97,881 hectares (378 sq miles) are divided into five blocks, two of which are now open to the public.",
    activities: ["Leopard Safari", "Bird Watching", "Sithulpawwa Rock Temple", "Yala Beach Walk"]
  },
  { 
    id: 5, 
    slug: "kandy",
    name: "Kandy", 
    title: "The Sacred Hill Capital", 
    image: "https://cdn.getyourguide.com/img/location/5c83eaac2b43a.jpeg/88.jpg", 
    weather: "24°C", 
    tags: ["Culture", "Buddhism", "Lakes"],
    description: "Kandy is a large city in central Sri Lanka. It's set on a plateau surrounded by mountains, which are home to tea plantations and biodiverse rainforest. The city's heart is scenic Kandy Lake (Bogambara Lake), which is popular for strolling.",
    activities: ["Temple of the Tooth", "Royal Botanical Gardens", "Kandy Cultural Show", "Bahirawakanda Temple"]
  },
  { 
    id: 6, 
    slug: "galle",
    name: "Galle", 
    title: "The Colonial Fort City", 
    image: "https://images.unsplash.com/photo-1586716246419-5d2788e99351?q=80&w=1000&auto=format&fit=crop", 
    weather: "29°C", 
    tags: ["Colonial", "Architecture", "Ocean"],
    description: "Galle is a city on the southwest coast of Sri Lanka. It's known for Galle Fort, the fortified old city founded by Portuguese colonists in the 16th century. Stone sea walls, expanded by the Dutch, encircle car-free streets with architecture reflecting Portuguese, Dutch and British rule.",
    activities: ["Walk the Ramparts", "Lighthouse Photo", "Dutch Hospital Shopping", "Unawatuna Beach"]
  },
];

export default function DestinationDetailPage() {
  const params = useParams();
  const slug = (params?.slug as string) || "";
  
  const dest = destinations.find(d => d.slug === slug.toLowerCase()) || destinations[2]; // Fallback to Sigiriya if not found

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={dest.image} 
            alt={dest.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-premium-dark/30 via-transparent to-white" />
        </div>
        
        <div className="container mx-auto px-6 h-full flex flex-col justify-end pb-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex gap-2 mb-6">
              {dest.tags.map((tag, idx) => (
                <span key={idx} className="bg-ocean text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-6xl md:text-9xl font-bold text-premium-dark mb-4 tracking-tighter">
              {dest.name}
            </h1>
            <p className="text-2xl md:text-3xl text-premium-dark font-serif italic mb-8">
              {dest.title}
            </p>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 bg-premium-dark/5 backdrop-blur-md px-6 py-3 rounded-2xl border border-premium-dark/10">
                <Thermometer className="text-ocean" size={20} />
                <span className="font-bold text-premium-dark">{dest.weather}</span>
              </div>
              <div className="flex items-center gap-2 bg-premium-dark/5 backdrop-blur-md px-6 py-3 rounded-2xl border border-premium-dark/10">
                <MapPin className="text-ocean" size={20} />
                <span className="font-bold text-premium-dark">Sri Lanka</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="container mx-auto px-6 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          {/* Main Description */}
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold text-premium-dark mb-8 tracking-tight">
              About the <span className="text-ocean font-serif italic">Journey</span>
            </h2>
            <p className="text-xl text-premium-dark/70 leading-relaxed mb-12">
              {dest.description}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {dest.activities.map((act, i) => (
                <div key={i} className="flex items-center gap-4 p-6 rounded-3xl bg-premium-dark/[0.03] border border-premium-dark/10 group hover:bg-premium-dark/[0.06] transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-ocean shadow-sm group-hover:scale-110 transition-transform">
                    <Compass size={24} />
                  </div>
                  <span className="text-lg font-bold text-premium-dark">{act}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar CTA */}
          <div className="lg:col-span-1">
            <div className="bg-premium-dark rounded-[3rem] p-10 text-white sticky top-32 shadow-2xl">
              <Sparkles className="text-ocean mb-6" size={40} />
              <h3 className="text-3xl font-bold mb-6 leading-tight">
                Plan Your <br /> {dest.name} Tour
              </h3>
              <p className="text-white/70 mb-10 leading-relaxed">
                Experience the magic of {dest.name} with our custom-tailored travel packages and luxury vehicle services.
              </p>
              
              <Link 
                href="/packages"
                className="w-full flex items-center justify-center gap-3 bg-ocean text-white py-5 rounded-2xl font-bold hover:bg-white hover:text-premium-dark transition-all mb-4"
              >
                View Packages
                <ArrowRight size={20} />
              </Link>
              <Link 
                href={waLink(`Hi, I'm interested in planning a tour to ${dest.name} and would like to get a quote.`)}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-white/10 text-white py-5 rounded-2xl font-bold hover:bg-white/20 transition-all"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Suggested Packages */}
      <section className="container mx-auto px-6 mt-32">
        <div className="border-t border-premium-dark/10 pt-20">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-premium-dark tracking-tight mb-4">Recommended for You</h2>
              <p className="text-premium-dark/60">Top-rated tour packages featuring {dest.name}.</p>
            </div>
            <Link href="/packages" className="text-ocean font-bold hover:underline flex items-center gap-2">
              All Packages <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group bg-premium-dark/[0.03] rounded-[2.5rem] overflow-hidden border border-premium-dark/10 hover:shadow-xl transition-all">
                <div className="h-64 bg-premium-dark/5 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-premium-dark/10 font-bold text-6xl italic">0{i}</div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-2 text-ocean font-bold text-xs uppercase tracking-widest mb-3">
                    <Clock size={14} />
                    <span>7 Days Tour</span>
                  </div>
                  <h4 className="text-xl font-bold text-premium-dark mb-4 group-hover:text-ocean transition-colors">Luxury Island Highlights</h4>
                  <Link href="/packages" className="text-premium-dark font-bold flex items-center gap-2 text-sm group-hover:translate-x-2 transition-transform">
                    View Detail <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
