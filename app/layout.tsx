import "@/styles.css";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { WhatsappFab } from "@/components/site/WhatsappFab";
import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Omar Tour Lanka — Luxury Sri Lanka Tours & Vehicle Booking",
  description: "Discover Sri Lanka with premium vehicles, curated tour packages, and unforgettable cinematic travel experiences.",
  openGraph: {
    title: "Omar Tour Lanka",
    description: "Luxury vehicle booking & travel experiences across paradise island.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SmoothScroll />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsappFab />
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
