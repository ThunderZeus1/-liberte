"use client";

import { NavBar } from "@/components/ui/tubelight-navbar";
import { tubelightNavItems } from "@/lib/tubelight-nav-items";

/**
 * Client-side wrapper so the nav item list (which holds Lucide icon
 * components) never has to cross the server/client boundary as a prop —
 * layout.tsx just renders this, it doesn't pass icon-laden data into it.
 */
export function SiteNav() {
  return <NavBar items={tubelightNavItems} />;
}
