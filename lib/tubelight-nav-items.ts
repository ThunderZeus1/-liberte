import { Home, User, Briefcase, MapPin, Mail } from "lucide-react";

// Trimmed to 5 items to keep the floating pill compact — Airlines and
// Travel Information stay reachable via the footer and in-page links.
export const tubelightNavItems = [
  { name: "Home", url: "/", icon: Home },
  { name: "About", url: "/about", icon: User },
  { name: "Services", url: "/services", icon: Briefcase },
  { name: "Destinations", url: "/destinations", icon: MapPin },
  { name: "Contact", url: "/contact", icon: Mail },
];
