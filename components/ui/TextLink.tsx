import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRight } from "@/components/icons/ArrowRight";
import { cn } from "@/lib/cn";

type SharedProps = {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  /** Hide the trailing arrow (rare; default shows canonical arrow). */
  showArrow?: boolean;
};

type TextLinkAsButton = SharedProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children" | "disabled"> & {
    href?: undefined;
  };

type TextLinkAsAnchor = SharedProps &
  Omit<ComponentPropsWithoutRef<"a">, "className" | "children" | "href"> & {
    href: string;
  };

export type TextLinkProps = TextLinkAsButton | TextLinkAsAnchor;

/**
 * REZO Text Link — Figma Button System / Text Link.
 * Label + SVG arrow only. No fill, border, padding, or empty media siblings.
 * Hover underline applies to the label only; arrow translates +3px on hover.
 */
export function TextLink({
  children,
  className = "",
  disabled = false,
  showArrow = true,
  ...props
}: TextLinkProps) {
  const label = typeof children === "string" ? children.trim() : children;
  if (label == null || label === "") return null;

  const classes = cn(
    "group inline-flex items-center gap-[7px]",
    "bg-transparent p-0 m-0 border-0 shadow-none appearance-none",
    "font-[family-name:var(--font-label)] font-medium uppercase",
    "text-[length:var(--button-font-size)] leading-[var(--button-line-height)]",
    "tracking-[2.1px]",
    "transition-[color,opacity] duration-150 ease-out",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)]",
    "disabled:pointer-events-none disabled:opacity-[0.22]",
    "active:opacity-55",
    className,
  );

  const content = (
    <>
      <span className="underline-offset-[3px] group-hover:underline group-focus-visible:underline group-active:underline">
        {label}
      </span>
      {showArrow ? (
        <ArrowRight className="shrink-0 text-current transition-transform duration-150 ease-out group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px]" />
      ) : null}
    </>
  );

  if ("href" in props && props.href) {
    const { href, ...linkProps } = props;
    if (disabled) {
      return (
        <span className={cn(classes, "pointer-events-none opacity-[0.22]")} aria-disabled="true" role="link">
          {content}
        </span>
      );
    }
    return (
      <Link href={href} className={classes} {...linkProps}>
        {content}
      </Link>
    );
  }

  const { type, ...buttonProps } = props as TextLinkAsButton;
  return (
    <button type={type ?? "button"} className={classes} disabled={disabled} {...buttonProps}>
      {content}
    </button>
  );
}
