"use client";

import { useState } from "react";
import { X } from "lucide-react";
import sigiriya from "@/assets/dest-sigiriya.jpg";
import mirissa from "@/assets/dest-mirissa.jpg";
import yala from "@/assets/dest-yala.jpg";
import kandy from "@/assets/dest-kandy.jpg";
import galle from "@/assets/dest-galle.jpg";
import nuwara from "@/assets/dest-nuwara.jpg";
import hero from "@/assets/hero-ella.jpg";
import vehicleImg from "@/assets/vehicle-hero.jpg";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

// Masonry varying heights via span
const PICS = [
  { src: hero, alt: "Ella Nine Arches Bridge at sunset", span: "row-span-2" },
  { src: mirissa, alt: "Mirissa palm beach", span: "" },
  { src: sigiriya, alt: "Sigiriya Lion Rock at dawn", span: "row-span-2" },
  { src: yala, alt: "Leopard at Yala", span: "" },
  { src: kandy, alt: "Kandy temple reflected at twilight", span: "" },
  { src: galle, alt: "Galle Fort lighthouse", span: "row-span-2" },
  { src: nuwara, alt: "Tea fields in Nuwara Eliya", span: "" },
  { src: vehicleImg, alt: "Luxury van at coastal road", span: "" },
];

export default function Gallery() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <>
      <title>Gallery — Omar Tour Lanka</title>
      <meta name="description" content="A cinematic gallery of Sri Lanka — beaches, mountains, wildlife and luxury journeys." />

      <PageHero
        eyebrow="Gallery"
        title={<>Sri Lanka, <span className="text-gradient-sunset">frame by frame.</span></>}
        subtitle="A visual love letter to the island, our travelers and the moments in between."
        image={mirissa.src || mirissa}
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[200px] gap-4">
            {PICS.map((p, i) => (
              <Reveal key={i} delay={i * 0.04} className={p.span}>
                <button
                  onClick={() => setOpen(p.src.src)}
                  className="group relative h-full w-full overflow-hidden rounded-2xl glass hover-lift"
                >
                  <img src={p.src.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.6s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {open && (
        <div className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-md grid place-items-center p-6 animate-fade-in" onClick={() => setOpen(null)}>
          <button className="absolute top-6 right-6 grid h-11 w-11 place-items-center rounded-full glass-strong" onClick={() => setOpen(null)} aria-label="Close">
            <X className="h-5 w-5" />
          </button>
          <img src={open} alt="" className="max-h-[88vh] max-w-[92vw] rounded-2xl shadow-elev" />
        </div>
      )}
    </>
  );
}
