import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { InstagramIcon, FacebookIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { navLinks } from "@/lib/nav-links";
import { services } from "@/lib/data/services";
import { destinations } from "@/lib/data/destinations";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.3fr_0.85fr_0.95fr_0.95fr_1.05fr]">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-white/65">
            {siteConfig.description}
          </p>
          <div className="mt-2 flex items-center gap-3">
            <SocialIcon href={siteConfig.socials.instagram} label="Instagram">
              <InstagramIcon />
            </SocialIcon>
            <SocialIcon href={siteConfig.socials.facebook} label="Facebook">
              <FacebookIcon />
            </SocialIcon>
            <SocialIcon href={siteConfig.socials.linkedin} label="LinkedIn">
              <LinkedinIcon />
            </SocialIcon>
          </div>
        </div>

        <FooterColumn title="Navigate">
          {navLinks.map((link) => (
            <FooterLink key={link.href} href={link.href}>
              {link.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Services">
          {services.slice(0, 6).map((service) => (
            <FooterLink key={service.slug} href="/services">
              {service.title}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Destinations">
          {destinations.map((destination) => (
            <FooterLink key={destination.slug} href="/destinations">
              {destination.name}
            </FooterLink>
          ))}
        </FooterColumn>

        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
            Contact
          </h3>
          <a href={siteConfig.phoneHref} className="flex items-start gap-3 text-sm text-white/80 hover:text-white">
            <Phone size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-sm text-white/80 hover:text-white"
          >
            <MessageCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            Chat on WhatsApp
          </a>
          <a href={`mailto:${siteConfig.email}`} className="flex items-start gap-3 text-sm text-white/80 hover:text-white">
            <Mail size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            {siteConfig.email}
          </a>
          <p className="flex items-start gap-3 text-sm text-white/80">
            <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              {siteConfig.address.line1}
              <br />
              {siteConfig.address.line2}
            </span>
          </p>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">{title}</h3>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-sm text-white/80 hover:text-white">
      {children}
    </Link>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
    >
      {children}
    </a>
  );
}
