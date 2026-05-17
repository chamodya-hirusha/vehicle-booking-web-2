export const BRAND = "Omar Tour Lanka";
export const PHONE_RAW = "94715548478"; // assumed normalized: 071 554 8478 -> +94 71 554 8478
export const PHONE_DISPLAY = "+94 71 554 8478";
export const EMAIL = "hello@omartourlanka.com";

export function waLink(message = "Hello! I'd like to inquire about a tour with Omar Tour Lanka.") {
  return `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Explore", to: "/explore" },
  { label: "Vehicles", to: "/vehicles" },
  { label: "Packages", to: "/packages" },
  { label: "Destinations", to: "/destinations" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
] as const;
