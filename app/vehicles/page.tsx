"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Users, Fuel, Gauge, Shield, Star, ArrowRight, MessageCircle, X } from "lucide-react";
import Link from "next/link";

import { vehicleList } from "../../src/lib/data";
import { waLink } from "../../src/lib/site";


export default function VehiclesPage() {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [transmission, setTransmission] = useState("All");
  const [seats, setSeats] = useState("All");
  const [fuel, setFuel] = useState("All");
  const [maxPrice, setMaxPrice] = useState(200);
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Advanced filtering logic
  const filteredVehicles = vehicleList.filter((vehicle) => {
    // 1. Category Filter (SUV, Van, Sedan, Luxury)
    const matchesCategory =
      filter === "All" || vehicle.type.toLowerCase().includes(filter.toLowerCase());

    // 2. Search Query (name, type, description, features)
    const matchesSearch =
      searchQuery.trim() === "" ||
      vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.features.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));

    // 3. Transmission Filter
    const matchesTransmission =
      transmission === "All" ||
      vehicle.transmission.toLowerCase() === transmission.toLowerCase();

    // 4. Seats Filter
    const matchesSeats =
      seats === "All" ||
      (seats === "5" && vehicle.seats === 5) ||
      (seats === "7" && vehicle.seats === 7) ||
      (seats === "10" && vehicle.seats >= 10);

    // 5. Fuel Filter
    const matchesFuel =
      fuel === "All" || vehicle.fuel.toLowerCase() === fuel.toLowerCase();

    // 6. Max Price Filter
    const matchesPrice = vehicle.price <= maxPrice;

    return (
      matchesCategory &&
      matchesSearch &&
      matchesTransmission &&
      matchesSeats &&
      matchesFuel &&
      matchesPrice
    );
  });

  const handleResetFilters = () => {
    setSearchQuery("");
    setFilter("All");
    setTransmission("All");
    setSeats("All");
    setFuel("All");
    setMaxPrice(200);
  };

  const hasActiveFilters =
    searchQuery !== "" ||
    filter !== "All" ||
    transmission !== "All" ||
    seats !== "All" ||
    fuel !== "All" ||
    maxPrice < 200;

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <span className="text-sunset font-bold tracking-widest uppercase text-sm mb-4 block text-center">Our Elite Fleet</span>
          <h1 className="text-4xl md:text-7xl font-bold text-premium-dark tracking-tighter text-center mb-8">
            Premium Vehicle <span className="text-sunset">Booking</span>
          </h1>
          <p className="text-xl text-gray-500 text-center max-w-2xl mx-auto">
            Travel in style and comfort with our wide range of luxury vehicles maintained to international standards.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="mb-16">
          <div className="glass rounded-[2rem] md:rounded-[2.5rem] p-2 md:p-3 flex flex-col lg:flex-row items-center gap-4 border border-charcoal/10">
            <div className="relative flex-grow w-full flex items-center">
              <Search className="absolute left-6 text-gray-400" size={20} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by vehicle name, type, features..."
                className="w-full pl-16 pr-12 py-4 bg-white/40 rounded-[1.5rem] border-none focus:ring-2 focus:ring-sunset transition-all outline-none text-premium-dark font-medium"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 text-gray-400 hover:text-premium-dark p-1 rounded-full hover:bg-black/5 transition-all cursor-pointer"
                  aria-label="Clear search"
                >
                  <X size={18} />
                </button>
              )}
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto flex-shrink-0">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar px-2 py-1 flex-grow">
                {["All", "SUV", "Van", "Sedan", "Luxury"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`px-8 py-3.5 rounded-2xl font-bold transition-all whitespace-nowrap flex-shrink-0 ${
                      filter === item 
                      ? "bg-premium-dark text-white shadow-xl shadow-black/20 scale-105" 
                      : "bg-white text-premium-dark/60 hover:bg-white/80"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className={`h-14 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 border border-charcoal/10 transition-all cursor-pointer ${
                  showAdvanced 
                    ? "bg-sunset text-white border-transparent shadow-lg shadow-sunset/20" 
                    : "bg-white text-premium-dark hover:bg-white/80"
                }`}
              >
                <Filter size={18} />
                <span>Filters</span>
                {(transmission !== "All" || seats !== "All" || fuel !== "All" || maxPrice < 200) && (
                  <span className="w-2 h-2 bg-tropical rounded-full animate-pulse" />
                )}
              </button>
            </div>
          </div>

          {/* Advanced Filters Expandable Panel */}
          {showAdvanced && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-6 md:p-8 bg-white rounded-[2rem] border border-charcoal/10 shadow-xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Transmission */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-premium-dark/60 uppercase tracking-wider">Transmission</label>
                  <div className="grid grid-cols-3 gap-1 bg-charcoal/5 p-1 rounded-xl">
                    {["All", "Auto", "Manual"].map((type) => (
                      <button
                        key={type}
                        onClick={() => setTransmission(type)}
                        className={`py-2 text-xs font-bold rounded-lg transition-all ${
                          transmission === type
                            ? "bg-white text-premium-dark shadow-sm"
                            : "text-premium-dark/60 hover:text-premium-dark"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Seats Capacity */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-premium-dark/60 uppercase tracking-wider">Seating Capacity</label>
                  <div className="grid grid-cols-4 gap-1 bg-charcoal/5 p-1 rounded-xl">
                    {[
                      { label: "All", value: "All" },
                      { label: "5 Seats", value: "5" },
                      { label: "7 Seats", value: "7" },
                      { label: "10+", value: "10" }
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setSeats(opt.value)}
                        className={`py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap ${
                          seats === opt.value
                            ? "bg-white text-premium-dark shadow-sm"
                            : "text-premium-dark/60 hover:text-premium-dark"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fuel Type */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-premium-dark/60 uppercase tracking-wider">Fuel Type</label>
                  <div className="grid grid-cols-3 gap-1 bg-charcoal/5 p-1 rounded-xl">
                    {["All", "Diesel", "Hybrid"].map((type) => (
                      <button
                        key={type}
                        onClick={() => setFuel(type)}
                        className={`py-2 text-xs font-bold rounded-lg transition-all ${
                          fuel === type
                            ? "bg-white text-premium-dark shadow-sm"
                            : "text-premium-dark/60 hover:text-premium-dark"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Max Price Range */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-premium-dark/60 uppercase tracking-wider">Max Price (Daily)</label>
                    <span className="text-sm font-bold text-sunset">${maxPrice}/day</span>
                  </div>
                  <div className="flex items-center gap-4 h-10">
                    <input
                      type="range"
                      min="60"
                      max="200"
                      step="10"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full h-1.5 bg-charcoal/10 rounded-lg appearance-none cursor-pointer accent-sunset"
                    />
                  </div>
                </div>
              </div>

              {/* Reset Controls */}
              <div className="mt-6 pt-6 border-t border-charcoal/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                <span className="text-xs font-bold text-premium-dark/40">
                  Showing {filteredVehicles.length} of {vehicleList.length} premium vehicles
                </span>
                <button
                  onClick={handleResetFilters}
                  className="w-full sm:w-auto px-5 py-2.5 bg-charcoal/5 hover:bg-charcoal/10 rounded-xl text-xs font-bold text-premium-dark transition-all cursor-pointer text-center"
                >
                  Reset All Filters
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Grid */}
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredVehicles.map((vehicle, i) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-72 overflow-hidden bg-gray-200">
                  <img 
                    src={vehicle.image} 
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop";
                    }}
                  />
                  <div className="absolute top-6 left-6">
                    <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-premium-dark shadow-sm">
                      {vehicle.type}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <div className="mb-6">
                    <h3 className="text-lg md:text-2xl font-bold text-premium-dark mb-1 leading-tight truncate">{vehicle.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Daily Rate</span>
                      <span className="text-xl font-bold text-sunset">${vehicle.price}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 md:gap-4 mb-8">
                    <div className="flex flex-col items-center gap-2 p-2 md:p-3 bg-charcoal/5 rounded-2xl">
                      <Users size={18} className="text-ocean" />
                      <span className="text-xs font-bold text-premium-dark">{vehicle.seats} Seats</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 p-2 md:p-3 bg-charcoal/5 rounded-2xl">
                      <Fuel size={18} className="text-tropical" />
                      <span className="text-xs font-bold text-premium-dark">{vehicle.fuel}</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 p-2 md:p-3 bg-charcoal/5 rounded-2xl">
                      <Gauge size={18} className="text-lavender" />
                      <span className="text-xs font-bold text-premium-dark">{vehicle.transmission}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link 
                      href={waLink(`Hi, I want to book the ${vehicle.name}`)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-grow h-14 flex items-center justify-center gap-2 bg-tropical text-white rounded-2xl font-bold hover:bg-tropical/90 transition-all active:scale-95 shadow-lg shadow-tropical/20"
                    >
                      <MessageCircle size={20} />
                      Instant Book
                    </Link>
                    <Link 
                      href={`/vehicles/${vehicle.id}`}
                      className="w-14 h-14 flex items-center justify-center bg-white border border-charcoal/10 text-premium-dark rounded-2xl hover:bg-premium-dark hover:text-white transition-all shadow-sm hover:shadow-md group/btn"
                    >
                      <ArrowRight size={24} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-charcoal/5 rounded-[2rem] md:rounded-[2.5rem] border border-dashed border-charcoal/10 max-w-2xl mx-auto px-6">
            <Filter className="mx-auto text-charcoal/30 mb-6" size={48} />
            <h3 className="text-2xl font-bold text-premium-dark mb-2">No Vehicles Match Your Search</h3>
            <p className="text-gray-500 mb-8">
              We couldn't find any vehicles fitting your specific filters. Try expanding your search or resetting your selections.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-8 py-4 bg-premium-dark text-white rounded-2xl font-bold hover:bg-premium-dark/90 active:scale-95 transition-all shadow-lg cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

