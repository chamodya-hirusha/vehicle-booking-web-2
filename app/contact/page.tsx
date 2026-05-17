"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Send, 
  Check, 
  Loader2, 
  Compass, 
  HelpCircle, 
  Copy, 
  Sparkles,
  Calendar,
  Users,
  Car,
  Map,
  Clock
} from "lucide-react";
import { PHONE_DISPLAY, EMAIL, waLink, BRAND } from "@/lib/site";
import { Reveal } from "@/components/site/Reveal";
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  guests: string;
  date: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
}

const HUBS = [
  {
    id: "colombo",
    name: "Colombo Head Office",
    region: "West Coast",
    description: "24/7 Operations Command, Elite SUV Fleet (Mercedes-Benz, Range Rover), Head Concierge Team.",
    coords: { x: "28%", y: "65%" },
    fleet: "Elite Sedans, Luxury SUVs"
  },
  {
    id: "galle",
    name: "Galle Coastal Hub",
    region: "South Coast",
    description: "Southern Expressway support, luxury passenger vans, surf tour concierge, beachfront assistance.",
    coords: { x: "32%", y: "88%" },
    fleet: "Luxury Vans, Convertibles"
  },
  {
    id: "kandy",
    name: "Kandy Highlands Hub",
    region: "Hill Country",
    description: "Highland tour operations, tea estate transfers, private mountain guides, climate-ready premium 4x4s.",
    coords: { x: "48%", y: "52%" },
    fleet: "Premium 4x4s, Luxury Vans"
  },
  {
    id: "yala",
    name: "Yala Safari Base",
    region: "Southeast Wilderness",
    description: "Safari coordination center, custom-engineered luxury safari jeeps, national park trackers, glamping transfers.",
    coords: { x: "68%", y: "78%" },
    fleet: "Luxury Safari Jeeps, 4x4s"
  },
  {
    id: "sigiriya",
    name: "Sigiriya Cultural Hub",
    region: "Cultural Triangle",
    description: "Ancient heritage guides, drone photography coordinators, luxury helicopter charter transfers.",
    coords: { x: "46%", y: "30%" },
    fleet: "Elite SUVs, Helicopter Charter"
  }
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    service: "",
    guests: "2",
    date: "",
    message: ""
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeHub, setActiveHub] = useState<typeof HUBS[0]>(HUBS[0]);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!form.name.trim()) tempErrors.name = "Full name is required";
    if (!form.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = "Please enter a valid email";
    }
    if (!form.phone.trim()) tempErrors.phone = "Phone or WhatsApp number is required";
    if (!form.service) tempErrors.service = "Please select a service";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fill in all required fields correctly.");
      return;
    }

    setIsSending(true);

    // Simulate luxury API response / email sending
    await new Promise(resolve => setTimeout(resolve, 1800));

    setIsSending(false);
    setIsSubmitted(true);
    toast.success("Inquiry sent successfully! A travel designer will reach out shortly.");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    toast.success("Email address copied to clipboard!");
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <>
      <title>Contact Our Travel Designers — {BRAND}</title>
      <meta name="description" content="Get in touch with Omar Tour Lanka. Inquire about customized luxury tour packages, elite vehicle booking, and private chauffeurs in Sri Lanka." />

      <div className="pt-32 pb-24 bg-background min-h-screen relative overflow-hidden noise">
        {/* Cinematic Backdrop Glow */}
        <div className="absolute top-0 right-1/4 h-[35rem] w-[35rem] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 h-[40rem] w-[40rem] rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

        {/* Hero Header */}
        <section className="container mx-auto px-6 mb-20 text-center relative z-10">
          <Reveal>
            <span className="inline-flex w-fit items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-foreground/80 mb-6">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> Curating Excellence
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-none">
              Let's Co-Create Your <br />
              <span className="text-gradient-sunset">Paradise Story</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Whether you wish to book an elite chauffeur-driven vehicle, customize a luxury multi-day tour package, or seek local travel wisdom — our team is here for you 24/7.
            </p>
          </Reveal>
        </section>

        {/* Main Grid Content */}
        <section className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
            
            {/* Left Column: Cards & Interactive Hubs Map */}
            <div className="lg:col-span-5 space-y-10">
              
              {/* Quick Contact Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Call & WhatsApp Card */}
                <Reveal delay={0.2} className="h-full">
                  <div className="glass rounded-3xl p-6 hover-lift flex flex-col justify-between h-full group">
                    <div>
                      <div className="h-10 w-10 rounded-xl bg-sunset shadow-sunset grid place-items-center mb-6">
                        <Phone className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <h4 className="font-display text-lg font-semibold text-foreground mb-2">Speak Instantly</h4>
                      <p className="text-sm text-muted-foreground mb-4">Direct booking hotline & WhatsApp support.</p>
                    </div>
                    <div className="space-y-2 mt-auto">
                      <a href={`tel:${PHONE_DISPLAY}`} className="block text-sm font-semibold hover:text-primary transition-colors">
                        {PHONE_DISPLAY}
                      </a>
                      <a 
                        href={waLink("Hello! I would like to consult with a travel designer about my Sri Lanka tour.")}
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" /> Chat via WhatsApp
                      </a>
                    </div>
                  </div>
                </Reveal>

                {/* Email Inquiry Card */}
                <Reveal delay={0.3} className="h-full">
                  <div className="glass rounded-3xl p-6 hover-lift flex flex-col justify-between h-full group">
                    <div>
                      <div className="h-10 w-10 rounded-xl bg-sunset shadow-sunset grid place-items-center mb-6">
                        <Mail className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <h4 className="font-display text-lg font-semibold text-foreground mb-2">Direct Email</h4>
                      <p className="text-sm text-muted-foreground mb-4">Send detailed briefs and custom requests.</p>
                    </div>
                    <div className="space-y-2 mt-auto">
                      <a href={`mailto:${EMAIL}`} className="block text-sm font-semibold hover:text-primary transition-colors truncate">
                        {EMAIL}
                      </a>
                      <button 
                        onClick={copyToClipboard}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" /> Copied Email
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> Copy Email Address
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Sri Lanka Map Concierge Widget */}
              <Reveal delay={0.4}>
                <div className="glass rounded-[2.5rem] p-8 shadow-lg relative overflow-hidden">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-primary font-bold">Island Coverage</span>
                      <h3 className="font-display text-2xl font-bold text-foreground">Our Regional Hubs</h3>
                    </div>
                    <Map className="h-6 w-6 text-primary opacity-60" />
                  </div>

                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    With offices and fleets strategically situated across the island, we ensure seamless safety, local expertise, and rapid support. Hover/tap the hubs below to discover our capabilities:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    
                    {/* Simulated Styled Map Outline */}
                    <div className="md:col-span-6 relative aspect-[3/4] bg-night/20 dark:bg-white/5 rounded-3xl border border-white/5 p-4 flex items-center justify-center min-h-[260px] overflow-hidden">
                      {/* Stylized Island Grid Shape */}
                      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.2)_0%,transparent_70%)]" />
                      
                      {/* Simulated Island Path */}
                      <svg viewBox="0 0 200 300" className="w-full h-full max-h-[220px] text-primary/10 drop-shadow-[0_0_12px_rgba(56,189,248,0.15)]" fill="currentColor">
                        <path d="M100,20 C120,40 140,80 145,110 C150,140 160,180 150,220 C140,250 120,275 100,280 C80,275 60,250 50,220 C40,180 50,140 55,110 C60,80 80,40 100,20 Z" />
                      </svg>

                      {/* Hot Spot Markers */}
                      {HUBS.map((hub) => {
                        const isActive = activeHub.id === hub.id;
                        return (
                          <button
                            key={hub.id}
                            style={{ left: hub.coords.x, top: hub.coords.y }}
                            onClick={() => setActiveHub(hub)}
                            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                            aria-label={`View details for ${hub.name}`}
                          >
                            <span className="relative flex h-5 w-5">
                              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 duration-1000 ${isActive ? "scale-150 bg-sunset" : ""}`} />
                              <span className={`relative inline-flex rounded-full h-5 w-5 border border-white/20 items-center justify-center text-[9px] font-bold text-white shadow-md transition-all ${
                                isActive ? "bg-sunset shadow-sunset scale-125" : "bg-primary group-hover:bg-sunset/80"
                              }`}>
                                <MapPin className="h-2.5 w-2.5" />
                              </span>
                            </span>
                            
                            {/* Marker Hover Label */}
                            <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 glass px-2 py-0.5 rounded text-[9px] font-bold text-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30">
                              {hub.name.split(" ")[0]}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Hub Details Card */}
                    <div className="md:col-span-6 space-y-4">
                      <div className="bg-primary/5 dark:bg-white/5 border border-white/5 rounded-2xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[10px] uppercase font-extrabold tracking-widest text-primary px-2 py-0.5 rounded bg-primary/10">
                            {activeHub.region}
                          </span>
                        </div>
                        <h4 className="font-display text-lg font-bold text-foreground">{activeHub.name}</h4>
                        <p className="text-xs text-muted-foreground mt-2 leading-relaxed h-[85px] overflow-y-auto">
                          {activeHub.description}
                        </p>
                        
                        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
                          <span className="text-muted-foreground font-medium">Available Fleet:</span>
                          <span className="font-bold text-foreground flex items-center gap-1">
                            <Car className="h-3 w-3 text-primary" /> {activeHub.fleet.split(",")[0]}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </Reveal>

            </div>

            {/* Right Column: Luxury Inquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.3}>
                <div className="glass rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative">
                  
                  {/* Glowing aura inside form */}
                  <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

                  <AnimatePresence mode="wait">
                    {!isSubmitted ? (
                      <motion.div
                        key="contact-form"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="mb-10">
                          <h3 className="font-display text-3xl font-bold text-foreground mb-3">Custom Experience Planner</h3>
                          <p className="text-muted-foreground text-sm">
                            Fill out the details below, and an expert travel designer will handcraft your itinerary.
                          </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                          
                          {/* Name and Email in grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            
                            {/* Full Name */}
                            <div className="space-y-2">
                              <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-1.5">
                                Full Name <span className="text-primary">*</span>
                              </label>
                              <div className="relative">
                                <input
                                  type="text"
                                  id="name"
                                  name="name"
                                  value={form.name}
                                  onChange={handleInputChange}
                                  className={`w-full rounded-2xl border bg-transparent px-4 py-3.5 text-sm shadow-sm transition-all focus:outline-none focus:ring-1 focus:ring-primary ${
                                    errors.name ? "border-destructive/50" : "border-border hover:border-foreground/25"
                                  }`}
                                  placeholder="e.g. Alexander Mercer"
                                />
                              </div>
                              {errors.name && (
                                <p className="text-xs font-semibold text-destructive">{errors.name}</p>
                              )}
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                              <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-1.5">
                                Email Address <span className="text-primary">*</span>
                              </label>
                              <input
                                type="email"
                                id="email"
                                name="email"
                                value={form.email}
                                onChange={handleInputChange}
                                className={`w-full rounded-2xl border bg-transparent px-4 py-3.5 text-sm shadow-sm transition-all focus:outline-none focus:ring-1 focus:ring-primary ${
                                  errors.email ? "border-destructive/50" : "border-border hover:border-foreground/25"
                                }`}
                                placeholder="e.g. alexander@luxurytravel.com"
                              />
                              {errors.email && (
                                <p className="text-xs font-semibold text-destructive">{errors.email}</p>
                              )}
                            </div>

                          </div>

                          {/* Phone / WhatsApp & Service Choice in grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            
                            {/* Phone / WhatsApp */}
                            <div className="space-y-2">
                              <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-1.5">
                                WhatsApp / Phone <span className="text-primary">*</span>
                              </label>
                              <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium">
                                  📞
                                </span>
                                <input
                                  type="tel"
                                  id="phone"
                                  name="phone"
                                  value={form.phone}
                                  onChange={handleInputChange}
                                  className={`w-full rounded-2xl border bg-transparent pl-10 pr-4 py-3.5 text-sm shadow-sm transition-all focus:outline-none focus:ring-1 focus:ring-primary ${
                                    errors.phone ? "border-destructive/50" : "border-border hover:border-foreground/25"
                                  }`}
                                  placeholder="e.g. +1 (555) 019-2834"
                                />
                              </div>
                              {errors.phone && (
                                <p className="text-xs font-semibold text-destructive">{errors.phone}</p>
                              )}
                            </div>

                            {/* Service Type */}
                            <div className="space-y-2">
                              <label htmlFor="service" className="text-xs font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-1.5">
                                Desired Service <span className="text-primary">*</span>
                              </label>
                              <select
                                id="service"
                                name="service"
                                value={form.service}
                                onChange={handleInputChange}
                                className={`w-full rounded-2xl border bg-transparent px-4 py-3.5 text-sm shadow-sm transition-all focus:outline-none focus:ring-1 focus:ring-primary appearance-none cursor-pointer ${
                                  errors.service ? "border-destructive/50" : "border-border hover:border-foreground/25"
                                }`}
                              >
                                <option value="" disabled className="bg-night text-white">Select a premium service...</option>
                                <option value="vehicle" className="bg-night text-white">Elite Vehicle Booking (Chauffeur-Driven)</option>
                                <option value="package" className="bg-night text-white">Curated Tour Package</option>
                                <option value="custom" className="bg-night text-white">Bespoke Custom Itinerary Design</option>
                                <option value="general" className="bg-night text-white">General Luxury Consultation</option>
                              </select>
                              {errors.service && (
                                <p className="text-xs font-semibold text-destructive">{errors.service}</p>
                              )}
                            </div>

                          </div>

                          {/* Guests and Date */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            
                            {/* Travel Date */}
                            <div className="space-y-2">
                              <label htmlFor="date" className="text-xs font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5 text-primary" /> Target Travel Date / Month
                              </label>
                              <input
                                type="text"
                                id="date"
                                name="date"
                                value={form.date}
                                onChange={handleInputChange}
                                className="w-full rounded-2xl border border-border bg-transparent px-4 py-3.5 text-sm shadow-sm transition-all hover:border-foreground/25 focus:outline-none focus:ring-1 focus:ring-primary"
                                placeholder="e.g. October 2026, or Oct 12-24"
                              />
                            </div>

                            {/* Guests Count */}
                            <div className="space-y-2">
                              <label htmlFor="guests" className="text-xs font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-1.5">
                                <Users className="h-3.5 w-3.5 text-primary" /> Number of Guests
                              </label>
                              <select
                                id="guests"
                                name="guests"
                                value={form.guests}
                                onChange={handleInputChange}
                                className="w-full rounded-2xl border border-border bg-transparent px-4 py-3.5 text-sm shadow-sm transition-all hover:border-foreground/25 focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                              >
                                <option value="1" className="bg-night text-white">1 Explorer</option>
                                <option value="2" className="bg-night text-white">2 Explorers</option>
                                <option value="3-5" className="bg-night text-white">3 - 5 Guests (Family / Small Group)</option>
                                <option value="6-10" className="bg-night text-white">6 - 10 Guests (Medium Group)</option>
                                <option value="10+" className="bg-night text-white">10+ Guests (Corporate / Elite Retreat)</option>
                              </select>
                            </div>

                          </div>

                          {/* Message Area */}
                          <div className="space-y-2">
                            <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-foreground/80 flex items-center gap-1.5">
                              Tailor-Made Tour Requests / Details
                            </label>
                            <textarea
                              id="message"
                              name="message"
                              rows={4}
                              value={form.message}
                              onChange={handleInputChange}
                              className="w-full rounded-2xl border border-border bg-transparent px-4 py-3.5 text-sm shadow-sm transition-all hover:border-foreground/25 focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                              placeholder="Tell us about your dream highlights (e.g., Tea plantation bungalow stays, private beach dinners, historic fortress walks, whale watching...)"
                            />
                          </div>

                          {/* Submit Button */}
                          <button
                            type="submit"
                            disabled={isSending}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-sunset py-4 px-6 text-sm font-semibold text-primary-foreground shadow-sunset transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                          >
                            {isSending ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Processing Luxury Consultation...
                              </>
                            ) : (
                              <>
                                <Send className="h-4 w-4" />
                                Initiate Private Concierge Consultation
                              </>
                            )}
                          </button>

                        </form>
                      </motion.div>
                    ) : (
                      /* Success View */
                      <motion.div
                        key="success-card"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="text-center py-12 px-4 flex flex-col items-center justify-center"
                      >
                        <div className="h-20 w-20 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 grid place-items-center mb-8 animate-bounce-slow">
                          <Check size={40} className="stroke-[3]" />
                        </div>
                        
                        <span className="text-xs uppercase tracking-widest text-primary font-extrabold mb-3">
                          Thank You, {form.name.split(" ")[0]}
                        </span>
                        
                        <h3 className="font-display text-4xl font-bold text-foreground mb-6">
                          Inquiry Received Successfully
                        </h3>
                        
                        <p className="text-muted-foreground leading-relaxed max-w-md mb-8">
                          Your custom travel inquiry has been transmitted directly to our Lead Travel Designer. A consultant will review your request and reach out to you via <strong className="text-foreground">WhatsApp ({form.phone})</strong> and <strong className="text-foreground">Email ({form.email})</strong> within <span className="text-primary font-bold">2 hours</span>.
                        </p>

                        <div className="bg-primary/5 dark:bg-white/5 border border-white/5 rounded-2xl p-6 text-left max-w-sm w-full mb-8">
                          <h4 className="text-xs uppercase font-extrabold tracking-widest text-primary mb-3">Selected Service</h4>
                          <p className="text-sm font-bold text-foreground flex items-center gap-2 mb-4">
                            <Compass className="h-4 w-4 text-primary" />
                            {form.service === "vehicle" && "Elite Chauffeur-Driven Vehicle"}
                            {form.service === "package" && "Curated Island Tour Package"}
                            {form.service === "custom" && "Bespoke Custom Itinerary Design"}
                            {form.service === "general" && "General Luxury Consultation"}
                          </p>
                          <div className="text-xs text-muted-foreground flex items-center justify-between">
                            <span>Guests: {form.guests}</span>
                            {form.date && <span>Travel Date: {form.date}</span>}
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            setIsSubmitted(false);
                            setForm({
                              name: "",
                              email: "",
                              phone: "",
                              service: "",
                              guests: "2",
                              date: "",
                              message: ""
                            });
                          }}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer"
                        >
                          Send another inquiry
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </Reveal>
            </div>

          </div>
        </section>

        {/* FAQs Accordion Section */}
        <section className="bg-primary/5 dark:bg-white/5 border-y border-white/5 py-24 relative z-10">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-16">
              <Reveal>
                <div className="inline-flex h-10 w-10 rounded-xl bg-sunset shadow-sunset items-center justify-center mb-4">
                  <HelpCircle className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Frequently Answered Queries
                </h2>
                <p className="text-muted-foreground max-w-md mx-auto text-sm">
                  Everything you should know about co-designing luxury tours and booking elite vehicles in Sri Lanka.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="glass rounded-[2.5rem] p-8 md:p-12">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger className="font-display text-base font-bold text-foreground py-5 hover:text-primary transition-colors">
                      Can I book a vehicle without a private chauffeur driver?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                      To preserve the highest standards of safety, passenger comfort, and vehicle reliability, {BRAND} provides chauffeur-driven premium rentals exclusively. Our drivers are certified professionals, fully fluent in English, who serve as your local concierge and navigator on Sri Lanka's unique roads.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-2">
                    <AccordionTrigger className="font-display text-base font-bold text-foreground py-5 hover:text-primary transition-colors">
                      How far in advance should I co-design my custom tour?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                      We advise booking your bespoke experience at least 2 to 4 weeks prior to arrival. This ensures peak availability of our elite vehicle fleet (such as Mercedes-Benz SUVs) and permits us to secure exclusive accommodations in Sri Lanka's finest tea bungalows, wild safaris, and beachside boutique resorts.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-3">
                    <AccordionTrigger className="font-display text-base font-bold text-foreground py-5 hover:text-primary transition-colors">
                      Are your luxury safari packages private?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                      Yes. All safari tours and wildlife transfers operated by {BRAND} are 100% private. You will travel in a custom-engineered open-top premium 4x4 safari cruiser, accompanied solely by your group, a dedicated chauffeur-guide, and a local expert tracker for peak animal sighting success.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-4">
                    <AccordionTrigger className="font-display text-base font-bold text-foreground py-5 hover:text-primary transition-colors">
                      What is your support structure during our trip on the island?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                      We offer a dedicated 24/7 concierge support channel on WhatsApp. Throughout your travel across Sri Lanka, you can text or call your assigned travel designer to adjust itineraries in real-time, arrange fine-dining bookings, check weather updates, or request route alterations.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="item-5">
                    <AccordionTrigger className="font-display text-base font-bold text-foreground py-5 hover:text-primary transition-colors">
                      What happens in case of flight delays or sudden changes?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                      Our Colombo command center actively monitors airport flight statuses. If your incoming flight is delayed, our airport concierge team will seamlessly adjust your luxury pickup slot automatically. Itinerary changes during travel are accommodated smoothly via our 24/7 WhatsApp concierge.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Brand Showcase Map CTA */}
        <section className="container mx-auto px-6 pt-24 text-center">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] p-12 md:p-20 shadow-elev">
              <div className="absolute inset-0 bg-aurora opacity-90" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_50%)]" />
              <div className="relative">
                <h2 className="font-display text-4xl sm:text-6xl font-bold leading-tight max-w-3xl mx-auto text-white">
                  Experience Sri Lanka in Unrivaled Luxury
                </h2>
                <p className="mt-6 text-lg text-white/90 max-w-xl mx-auto">
                  Let us drive your story. Speak with a live travel manager now.
                </p>
                <div className="mt-10 flex flex-wrap gap-4 justify-center">
                  <a 
                    href={waLink("Hello! I am ready to plan my luxury trip. Let's talk.")} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-night hover:scale-[1.03] transition duration-300"
                  >
                    <MessageCircle className="h-4 w-4" /> Consult on WhatsApp
                  </a>
                  <a 
                    href={`tel:${PHONE_DISPLAY}`} 
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white hover:bg-white/10 transition duration-300"
                  >
                    <Phone className="h-4 w-4" /> Call Direct Line
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
