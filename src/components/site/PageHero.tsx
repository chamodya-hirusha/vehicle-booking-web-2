import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, subtitle, image, children }: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  image: any;
  children?: ReactNode;
}) {
  const imgSrc = image?.src || image;
  return (
    <section className="relative min-h-[70vh] flex items-end overflow-hidden pt-32 pb-20">
      <div className="absolute inset-0">
        <img src={imgSrc} alt="" className="h-full w-full object-cover scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/40" />
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-4">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          {eyebrow && <span className="inline-block rounded-full glass px-3 py-1 text-xs uppercase tracking-[0.2em] text-foreground/80">{eyebrow}</span>}
          <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] max-w-3xl">{title}</h1>
          {subtitle && <p className="mt-6 max-w-xl text-lg text-foreground/80">{subtitle}</p>}
          {children}
        </motion.div>
      </div>
    </section>
  );
}
