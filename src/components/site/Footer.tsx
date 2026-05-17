import Link from "next/link";
import { Compass, Instagram, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { BRAND, EMAIL, NAV, PHONE_DISPLAY, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-white/10 bg-[oklch(0.1_0.04_270)] text-slate-100">
      <div className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-aurora opacity-25 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-sunset shadow-sunset">
              <Compass className="h-5 w-5 text-primary-foreground" />
            </span>
            <span className="font-display text-xl font-semibold text-white">{BRAND}</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
            Luxury vehicle rentals and curated tour experiences across paradise island. From misty highlands to turquoise coastlines — we drive your story.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-xl glass hover:bg-white/15 text-slate-300 hover:text-white transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold mb-4 text-white">Explore</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            {NAV.map((n) => (
              <li key={n.to}><Link href={n.to} className="hover:text-white transition-colors">{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-semibold mb-4 text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-primary" /> <a href={waLink()} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">{PHONE_DISPLAY}</a></li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-primary" /> <a href={`mailto:${EMAIL}`} className="hover:text-white transition-colors">{EMAIL}</a></li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary" /> Colombo, Sri Lanka</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
          <p className="flex gap-6"><Link href="/" className="hover:text-white transition-colors">Privacy</Link><Link href="/" className="hover:text-white transition-colors">Terms</Link></p>
        </div>
      </div>
    </footer>
  );
}
