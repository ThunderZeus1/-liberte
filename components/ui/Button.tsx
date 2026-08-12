import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type CommonProps = {
  variant?: "primary" | "outline" | "outline-light" | "ghost";
  size?: "md" | "lg";
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const sizes = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const variants = {
  primary:
    "bg-brand text-paper shadow-[var(--shadow-soft-sm)] hover:bg-[var(--color-brand-dark)] hover:shadow-[var(--shadow-soft-md)] active:scale-[0.98]",
  outline:
    "border border-ink/15 text-ink hover:border-brand hover:text-brand active:scale-[0.98]",
  "outline-light":
    "border border-white/30 text-white hover:border-white hover:bg-white/10 active:scale-[0.98]",
  ghost: "text-ink hover:text-brand",
};

function classes(variant: CommonProps["variant"] = "primary", size: CommonProps["size"] = "md", className = "") {
  return `${base} ${sizes[size]} ${variants[variant]} ${className}`;
}

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant, size, icon: Icon, iconPosition = "right", className, children } = props;
  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon size={18} aria-hidden="true" />}
      {children}
      {Icon && iconPosition === "right" && <Icon size={18} aria-hidden="true" />}
    </>
  );

  if ("href" in props && props.href) {
    const { href, target, rel, onClick } = props;
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={classes(variant, size, className)}
      >
        {content}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- these are excluded from the `rest` spread below, not used directly
  const { href: _href, variant: _variant, size: _size, icon: _icon, iconPosition: _iconPosition, className: _className, children: _children, ...rest } = buttonProps;
  return (
    <button className={classes(variant, size, className)} {...rest}>
      {content}
    </button>
  );
}
