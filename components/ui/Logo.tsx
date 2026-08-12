import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

type LogoProps = {
  size?: "sm" | "md";
  className?: string;
};

const sizes = {
  sm: 40,
  md: 52,
};

/**
 * Renders the client's logo file (public/brand/logo.png) — background
 * removed and cropped tight to the mark, so it drops cleanly onto both
 * light and dark section backgrounds without a plate behind it.
 */
export function Logo({ size = "md", className = "" }: LogoProps) {
  const height = sizes[size];

  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/brand/logo.png"
        alt={siteConfig.name}
        width={348}
        height={156}
        style={{ height, width: "auto" }}
        priority
      />
    </span>
  );
}
