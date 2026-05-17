"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Users, Trophy, Compass, Heart, Award, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 bg-white">
      {/* Hero Section */}
      <section className="container mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sunset font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-8xl font-bold text-premium-dark tracking-tighter mb-8 leading-tight">
              Elevating Travel in <br />
              <span className="text-sunset">Paradise</span>
            </h1>
            <p className="text-xl text-gray-500 mb-10 leading-relaxed">
              Founded in 2015, Omar Lanka Tours started with a single vision: to redefine what high-end travel means in Sri Lanka. We believe that true luxury isn't just about expensive cars—it's about seamless experiences, local soul, and unwavering safety.
            </p>
            <div className="flex flex-wrap gap-6">
              <div className="glass p-6 rounded-3xl border-gray-100 shadow-xl shadow-black/5">
                <p className="text-4xl font-bold text-premium-dark mb-1">10+</p>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Years of Excellence</p>
              </div>
              <div className="glass p-6 rounded-3xl border-gray-100 shadow-xl shadow-black/5">
                <p className="text-4xl font-bold text-premium-dark mb-1">20k+</p>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Global Travelers</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=2070&auto=format&fit=crop" 
                alt="About Omar Lanka Tours"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-premium-dark p-10 rounded-[3rem] text-white shadow-2xl hidden md:block">
              <p className="text-3xl font-bold mb-2 tracking-tight text-sunset">99%</p>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Satisfaction Rate</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-sand py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-premium-dark tracking-tight mb-6">Our Core Values</h2>
            <p className="text-gray-500 max-w-xl mx-auto">We operate on a set of principles that ensure every mile you travel with us is a memory worth keeping.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: "Uncompromising Safety", desc: "Every vehicle is inspected daily and every driver is professionally certified." },
              { icon: Heart, title: "Passionate Service", desc: "We don't just drive you; we host you. Hospitality is in our DNA." },
              { icon: Compass, title: "Curated Discovery", desc: "We focus on quality over quantity, showing you the authentic Sri Lanka." }
            ].map((value, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-12 rounded-[3rem] shadow-xl shadow-black/5 flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 bg-sunset/10 rounded-3xl flex items-center justify-center text-sunset mb-8">
                  <value.icon size={40} />
                </div>
                <h4 className="text-2xl font-bold text-premium-dark mb-4">{value.title}</h4>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Story Timeline Mock */}
      <section className="py-32 container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <h3 className="text-4xl font-bold text-premium-dark mb-8 tracking-tight">Our Milestone Journey</h3>
            <p className="text-gray-500 leading-relaxed mb-12">How we grew from a small local fleet to Sri Lanka's leading luxury travel partner.</p>
            <Link 
              href="/contact"
              className="inline-flex items-center gap-3 bg-premium-dark text-white px-10 py-5 rounded-full font-bold hover:bg-sunset transition-all"
            >
              Contact Our Team
              <ArrowRight size={20} />
            </Link>
          </div>
          <div className="lg:w-2/3 space-y-12">
            {[
              { year: "2015", title: "The Beginning", desc: "Launched with 3 luxury vans and a passion for coastal tourism." },
              { year: "2018", title: "National Expansion", desc: "Expanded services to the hill country and established our Kandy office." },
              { year: "2021", title: "Digital Transformation", desc: "Launched our real-time booking platform and WhatsApp integration." },
              { year: "2024", title: "Luxury Redefined", desc: "Introduced our elite SUV fleet and exclusive private safari packages." }
            ].map((item, i) => (
              <div key={i} className="flex gap-10 group">
                <div className="text-4xl font-bold text-sunset opacity-30 group-hover:opacity-100 transition-opacity shrink-0">{item.year}</div>
                <div>
                  <h4 className="text-2xl font-bold text-premium-dark mb-2">{item.title}</h4>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
