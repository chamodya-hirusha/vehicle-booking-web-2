"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Star, Users, MapPin, Award, ShieldCheck, Sparkles, Quote } from "lucide-react";
import heroImg from "@/assets/hero-ella.jpg";
import vehicleImg from "@/assets/vehicle-hero.jpg";
import sigiriya from "@/assets/dest-sigiriya.jpg";
import mirissa from "@/assets/dest-mirissa.jpg";
import galle from "@/assets/dest-galle.jpg";
import yala from "@/assets/dest-yala.jpg";
import kandy from "@/assets/dest-kandy.jpg";
import nuwara from "@/assets/dest-nuwara.jpg";
import { waLink, PHONE_RAW } from "@/lib/site";
import { Reveal } from "@/components/site/Reveal";
import Link from "next/link";
import { vehicleList, packageList } from "../src/lib/data";

const destinations = [
  { name: "Sigiriya", tag: "Ancient Wonder", img: sigiriya },
  { name: "Mirissa", tag: "Turquoise Coast", img: mirissa },
  { name: "Galle Fort", tag: "Colonial Charm", img: galle },
  { name: "Yala", tag: "Wild Safari", img: yala },
  { name: "Kandy", tag: "Sacred Lake", img: kandy },
  { name: "Nuwara Eliya", tag: "Tea Country", img: nuwara },
];




export default function Home() {
  return (
    <>
      <title>Omar Tour Lanka — Discover Sri Lanka Like Never Before</title>
      <meta name="description" content="Luxury vehicle booking and unforgettable curated travel experiences across Sri Lanka." />

      {/* ============ HERO ============ */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <motion.img
            src={heroImg.src}
            alt="Sri Lanka cinematic landscape at sunset over Ella tea plantations"
            className="h-full w-full object-cover"
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.32_0.13_295)]/40 via-transparent to-[oklch(0.74_0.18_50)]/25 mix-blend-soft-light" />
        </div>

        {/* Animated sun / glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[28rem] w-[28rem] rounded-full bg-[oklch(0.85_0.18_60)]/40 animate-sun-pulse pointer-events-none" />

        {/* Drifting clouds */}
        <div className="absolute inset-x-0 top-24 h-40 pointer-events-none overflow-hidden">
          <div className="absolute top-2 h-24 w-72 rounded-full bg-white/10 blur-2xl animate-drift-slower" />
          <div className="absolute top-16 h-16 w-56 rounded-full bg-white/15 blur-xl animate-drift-slow" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-40 pb-24 min-h-screen flex flex-col justify-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex w-fit items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-foreground/85"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Paradise Island Awaits
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 1 }}
            className="mt-6 font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold leading-[0.95] max-w-4xl"
          >
            Discover Sri Lanka<br />
            <span className="text-gradient-sunset">Like Never Before</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.9 }}
            className="mt-6 max-w-xl text-lg text-foreground/85"
          >
            Luxury vehicle booking and unforgettable travel experiences across paradise island — crafted by locals, lived by you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link href="/packages" className="group inline-flex items-center gap-2 rounded-full bg-sunset px-7 py-4 text-sm font-semibold text-primary-foreground shadow-sunset transition-transform hover:scale-[1.03]">
              Explore Tours <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full glass-strong px-7 py-4 text-sm font-semibold text-foreground hover:bg-white/15 transition">
              <MessageCircle className="h-4 w-4" /> Book via WhatsApp
            </a>
          </motion.div>

          {/* Floating stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl"
          >
            {[
              { k: "12+", v: "Years Experience" },
              { k: "8K+", v: "Happy Travelers" },
              { k: "40+", v: "Destinations" },
              { k: "4.9", v: "Avg Rating" },
            ].map((s) => (
              <div key={s.v} className="glass rounded-2xl px-4 py-4">
                <div className="font-display text-3xl font-bold text-gradient-sunset">{s.k}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ============ FEATURED VEHICLES ============ */}
      <section className="relative py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.3em] text-primary">Premium Fleet</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Vehicles that match the journey.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/vehicles" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/90 hover:text-primary">
                See all vehicles <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {vehicleList.slice(0, 3).map((v, i) => (
              <Reveal key={v.name} delay={i * 0.08}>
                <div className="group relative overflow-hidden rounded-3xl glass hover-lift">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={v.image} alt={v.name} className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-2xl font-semibold">{v.name}</h3>
                    <div className="mt-2 flex items-center justify-between text-sm text-foreground/80">
                      <span>{v.seats} Seats · {v.transmission}</span>
                      <span className="text-primary font-semibold">From ${v.price}/day</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ POPULAR PACKAGES ============ */}
      <section className="relative py-28">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-0 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Curated Journeys</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold max-w-2xl">Tour packages crafted for unforgettable stories.</h2>
          </Reveal>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {packageList.slice(0, 3).map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <article className="group relative overflow-hidden rounded-3xl glass hover-lift h-[28rem]">
                  <img src={p.image} alt={p.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <span className="text-xs uppercase tracking-widest text-primary">{p.duration}</span>
                    <h3 className="mt-2 font-display text-2xl font-semibold">{p.title}</h3>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-foreground/80 text-sm">Starts at</span>
                      <span className="font-display text-2xl font-bold text-gradient-sunset">${p.price}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="relative py-28">
        <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Why Choose Us</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight">A premium island journey, designed around you.</h2>
            <p className="mt-6 text-foreground/80 max-w-lg">From private chauffeurs who know every hidden bend to thoughtfully curated hotel partners, every detail is engineered for delight.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { Icon: ShieldCheck, t: "Trusted & Safe", d: "Fully licensed, insured fleet & vetted drivers." },
              { Icon: Award, t: "Award-Winning", d: "Recognized for excellence in island hospitality." },
              { Icon: Users, t: "Private Guides", d: "Local experts who turn trips into stories." },
              { Icon: Sparkles, t: "Tailor-Made", d: "Itineraries shaped around how you travel." },
            ].map((f, i) => (
              <Reveal key={f.t} delay={i * 0.08}>
                <div className="glass rounded-2xl p-6 hover-lift h-full">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-sunset shadow-sunset"><f.Icon className="h-5 w-5 text-primary-foreground" /></div>
                  <h3 className="mt-4 font-display text-xl font-semibold">{f.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DESTINATIONS ============ */}
      <section className="relative py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.3em] text-primary">Top Destinations</span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Iconic places, framed cinematically.</h2>
            </Reveal>
            <Link href="/destinations" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-primary">All destinations <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {destinations.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.06}>
                <Link href="/destinations" className="group relative block overflow-hidden rounded-3xl aspect-[4/5] glass hover-lift">
                  <img src={d.img.src} alt={d.name} className="h-full w-full object-cover transition-transform duration-[1.6s] group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent" />
                  <div className="absolute bottom-0 p-6">
                    <span className="text-xs uppercase tracking-widest text-primary">{d.tag}</span>
                    <h3 className="mt-1 font-display text-3xl font-semibold">{d.name}</h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm text-foreground/85"><MapPin className="h-3.5 w-3.5" /> Sri Lanka</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="relative py-28">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Loved by Travelers</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold max-w-2xl">Stories from people who let us drive their journey.</h2>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {[
              { n: "Eva & Marco", c: "Italy", q: "Truly cinematic. Our driver felt like a friend who happened to know every secret in Sri Lanka." },
              { n: "Hiroshi T.", c: "Japan", q: "The vehicle was spotless, the route timing flawless. Worth every cent." },
              { n: "Sara K.", c: "UAE", q: "From Sigiriya at sunrise to surf at Mirissa — they made our honeymoon unforgettable." },
            ].map((t, i) => (
              <Reveal key={t.n} delay={i * 0.08}>
                <div className="glass rounded-3xl p-7 h-full">
                  <Quote className="h-7 w-7 text-primary opacity-80" />
                  <p className="mt-4 text-foreground/90 leading-relaxed">"{t.q}"</p>
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{t.n}</p>
                      <p className="text-xs text-muted-foreground">{t.c}</p>
                    </div>
                    <div className="flex text-primary">{[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA BANNER ============ */}
      <section className="relative py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="relative overflow-hidden rounded-[2.5rem] p-12 md:p-20 text-center shadow-elev">
            <div className="absolute inset-0 bg-aurora opacity-90" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_50%)]" />
            <div className="relative">
              <Reveal>
                <h2 className="font-display text-4xl sm:text-6xl font-bold leading-tight max-w-3xl mx-auto">Ready when paradise calls?</h2>
                <p className="mt-6 text-lg text-white/90 max-w-xl mx-auto">Tell us where to begin — we'll handcraft the rest.</p>
                <div className="mt-10 flex flex-wrap gap-4 justify-center">
                  <a href={waLink()} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-night hover:scale-[1.03] transition">
                    <MessageCircle className="h-4 w-4" /> Book via WhatsApp
                  </a>
                  <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white hover:bg-white/10 transition">
                    Talk to us
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
