import React from "react";
import { vehicleList } from "../../../src/lib/data";
import { waLink } from "../../../src/lib/site";
import { notFound } from "next/navigation";
import { 
  Users, 
  Fuel, 
  Gauge, 
  Shield, 
  Star, 
  CheckCircle2, 
  ArrowLeft, 
  MessageCircle, 
  Calendar,
  MapPin,
  Briefcase
} from "lucide-react";
import Link from "next/link";

export default async function VehicleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vehicle = vehicleList.find((v) => v.id === parseInt(id));

  if (!vehicle) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24 bg-sand min-h-screen">
      <div className="container mx-auto px-6">
        {/* Back Button */}
        <Link 
          href="/vehicles" 
          className="inline-flex items-center gap-2 text-premium-dark/60 hover:text-sunset font-bold mb-12 transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Fleet
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Image & Features */}
          <div className="space-y-10">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl bg-gray-200 aspect-[4/3]">
              <img 
                src={vehicle.image} 
                alt={vehicle.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-8 left-8">
                <span className="bg-white/90 backdrop-blur-md px-6 py-2 rounded-full text-sm font-bold text-premium-dark shadow-xl uppercase tracking-widest">
                  {vehicle.type}
                </span>
              </div>
            </div>

            <div className="glass p-10 rounded-[3rem]">
              <h3 className="text-2xl font-bold text-premium-dark mb-8 tracking-tight">Premium Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {vehicle.features.map((feature: string, i: number) => (
                  <div key={i} className="flex items-center gap-4 text-gray-600">
                    <div className="w-6 h-6 rounded-full bg-tropical/10 flex items-center justify-center text-tropical">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Details & Booking */}
          <div className="space-y-10">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1 text-gold">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">5.0 (48 Reviews)</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-premium-dark tracking-tighter mb-6 leading-none">
                {vehicle.name}
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed mb-8">
                {vehicle.description}
              </p>

              {/* Quick Specs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                {[
                  { icon: Users, label: "Capacity", value: `${vehicle.seats} Seats` },
                  { icon: Gauge, label: "Transmission", value: vehicle.transmission },
                  { icon: Fuel, label: "Fuel Type", value: vehicle.fuel },
                  { icon: Briefcase, label: "Luggage", value: vehicle.specs.luggage }
                ].map((spec, i) => (
                  <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-50 text-center">
                    <spec.icon size={24} className="text-sunset mx-auto mb-3" />
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{spec.label}</p>
                    <p className="text-sm font-bold text-premium-dark">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking Card */}
            <div className="bg-premium-dark rounded-[3.5rem] p-10 md:p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                <Shield size={200} />
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-end mb-10">
                  <div>
                    <p className="text-sunset font-bold uppercase tracking-widest text-xs mb-1">Total Daily Rate</p>
                    <h2 className="text-5xl font-bold">${vehicle.price}<span className="text-xl text-white/40 font-medium lowercase"> /day</span></h2>
                  </div>
                  <div className="bg-white/10 px-4 py-2 rounded-xl backdrop-blur-md">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Driver Status</p>
                    <p className="text-sm font-bold text-tropical">Included</p>
                  </div>
                </div>

                <div className="space-y-6 mb-10">
                  <div className="flex items-center gap-6 p-5 rounded-3xl bg-white/5 border border-white/10">
                    <Calendar className="text-sunset" size={24} />
                    <div className="flex-grow">
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Pick up Date</p>
                      <p className="font-bold">Select Travel Dates</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 p-5 rounded-3xl bg-white/5 border border-white/10">
                    <MapPin className="text-sunset" size={24} />
                    <div className="flex-grow">
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Location</p>
                      <p className="font-bold">Enter Delivery Location</p>
                    </div>
                  </div>
                </div>

                <Link 
                  href={waLink(`Hi, I want to book the ${vehicle.name}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-3 bg-sunset text-white py-6 rounded-3xl text-xl font-bold hover:scale-[1.02] transition-all shadow-xl shadow-sunset/20 active:scale-[0.98]"
                >
                  <MessageCircle size={24} />
                  Book via WhatsApp
                </Link>
                
                <p className="text-center text-white/30 text-xs mt-6 font-medium uppercase tracking-widest">
                  Secure Booking • No Credit Card Required
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specs Detail */}
        <section className="mt-24 pt-24 border-t border-gray-200">
          <h3 className="text-3xl font-bold text-premium-dark mb-12 tracking-tight">Detailed Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: "Engine Type", value: vehicle.specs.engine },
              { label: "Max Power", value: vehicle.specs.power },
              { label: "Air Conditioning", value: vehicle.specs.ac },
              { label: "Fuel Efficiency", value: "~14km / Liter" },
              { label: "Safety Rating", value: "5 Star ANCAP" },
              { label: "Entertainment", value: "Touchscreen / Android / Apple" },
              { label: "Drive Type", value: vehicle.transmission === "Auto" ? "RWD / 4WD" : "RWD" },
              { label: "Last Service", value: "Jan 2026" }
            ].map((item, i) => (
              <div key={i} className="border-l-2 border-sunset/20 pl-6">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">{item.label}</p>
                <p className="text-lg font-bold text-premium-dark">{item.value}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
