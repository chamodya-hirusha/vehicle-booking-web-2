import React from "react";
import { packageList } from "../../../src/lib/data";
import { waLink } from "../../../src/lib/site";
import { notFound } from "next/navigation";
import { 
  Clock, 
  Star, 
  CheckCircle2, 
  ArrowLeft, 
  MessageCircle, 
  Calendar,
  MapPin,
  Map,
  Camera,
  Coffee,
  Info
} from "lucide-react";
import Link from "next/link";

export default async function PackageDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pkg = packageList.find((p) => p.id === parseInt(id));

  if (!pkg) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        {/* Navigation */}
        <Link 
          href="/packages" 
          className="inline-flex items-center gap-2 text-premium-dark/60 hover:text-lavender font-bold mb-12 transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Packages
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl h-[30rem] lg:h-[45rem] bg-gray-200">
            <img 
              src={pkg.image} 
              alt={pkg.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-8 left-8">
              <span className="bg-white/90 backdrop-blur-md px-6 py-2 rounded-full text-sm font-bold text-premium-dark shadow-xl uppercase tracking-widest">
                {pkg.category}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-gold">
                <Star size={20} fill="currentColor" />
                <span className="text-premium-dark font-bold ml-1">{pkg.rating}</span>
              </div>
              <span className="text-gray-300">|</span>
              <div className="flex items-center gap-2 text-gray-500 font-bold uppercase tracking-widest text-xs">
                <Clock size={16} className="text-lavender" />
                {pkg.duration}
              </div>
            </div>

            <h1 className="text-4xl md:text-7xl font-bold text-premium-dark tracking-tighter mb-8 leading-none">
              {pkg.title}
            </h1>
            
            <p className="text-xl text-gray-500 leading-relaxed mb-10">
              {pkg.description}
            </p>

            <div className="bg-charcoal/5 p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] mb-12">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Starting From</p>
              <div className="flex items-end gap-2 mb-8">
                <span className="text-5xl md:text-6xl font-bold text-premium-dark">${pkg.price}</span>
                <span className="text-gray-400 font-medium mb-2 text-sm md:text-base">/ per person</span>
              </div>
              
              <Link 
                href={waLink(`Hi, I'm interested in the ${pkg.title} package`)}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-lavender text-white py-6 rounded-3xl text-xl font-bold hover:scale-[1.02] transition-all shadow-xl shadow-lavender/20 active:scale-[0.98]"
              >
                <MessageCircle size={24} />
                Inquire via WhatsApp
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50">
                <MapPin className="text-lavender" size={24} />
                <span className="font-bold text-premium-dark">Multiple Cities</span>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50">
                <Coffee className="text-lavender" size={24} />
                <span className="font-bold text-premium-dark">Daily Breakfast</span>
              </div>
            </div>
          </div>
        </div>

        {/* Itinerary & Inclusions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold text-premium-dark mb-12 flex items-center gap-4">
              <Map className="text-lavender" size={32} />
              The Itinerary
            </h2>

            <div className="space-y-8 md:space-y-12 relative before:absolute before:left-[1rem] md:before:left-[1.25rem] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
              {pkg.itinerary.map((item, i) => (
                <div key={i} className="relative pl-10 md:pl-16">
                  <div className="absolute left-0 top-0 w-8 h-8 md:w-10 md:h-10 bg-white border-2 md:border-4 border-lavender rounded-full flex items-center justify-center z-10 shadow-sm">
                    <span className="text-[10px] md:text-xs font-bold text-lavender">{item.day}</span>
                  </div>
                  <div className="bg-white p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-gray-100 hover:border-lavender/30 transition-all shadow-sm">
                    <h4 className="text-xl font-bold text-premium-dark mb-3">Day {item.day}: {item.title}</h4>
                    <p className="text-gray-500 leading-relaxed">{item.activity}</p>
                    <div className="flex gap-4 mt-6">
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                        <Camera size={14} /> Photo Stops
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                        <Coffee size={14} /> Meals Included
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-12">
            {/* Inclusions */}
            <div className="bg-premium-dark rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-10 text-white shadow-2xl">
              <h3 className="text-2xl font-bold mb-8">What's Included</h3>
              <ul className="space-y-6">
                {pkg.inclusions.map((inc, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <CheckCircle2 size={20} className="text-tropical mt-1 flex-shrink-0" />
                    <span className="text-white/80 font-medium">{inc}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-12 pt-8 border-t border-white/10">
                <div className="flex items-center gap-4 text-white/40">
                  <Info size={20} />
                  <p className="text-xs font-medium uppercase tracking-widest leading-relaxed">
                    Airfare, personal insurance, and evening meals are excluded unless mentioned.
                  </p>
                </div>
              </div>
            </div>

            {/* Support Box */}
            <div className="border-2 border-dashed border-gray-200 rounded-[3rem] p-10 text-center">
              <div className="w-16 h-16 bg-lavender/10 text-lavender rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle size={32} />
              </div>
              <h4 className="text-xl font-bold text-premium-dark mb-4">Custom Itinerary?</h4>
              <p className="text-gray-500 mb-8">
                We can tailor this journey to your specific needs and preferences.
              </p>
              <Link 
                href={waLink(`Hi, I'm interested in getting a custom itinerary tailored to my needs.`)}
                target="_blank"
                rel="noreferrer"
                className="text-lavender font-bold hover:underline"
              >
                Talk to a Consultant
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
