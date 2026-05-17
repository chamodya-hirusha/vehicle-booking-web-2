import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export function WhatsappFab() {
  return (
    <a
      href={waLink()}
      target="_blank" rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 group inline-flex items-center gap-2 rounded-full bg-[oklch(0.7_0.18_150)] px-4 py-3 text-sm font-semibold text-night shadow-elev transition-transform hover:scale-105"
      aria-label="Chat on WhatsApp"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-[oklch(0.7_0.18_150)] opacity-60 blur-xl group-hover:opacity-80 transition" />
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
