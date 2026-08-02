import Link from "next/link";
import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";

type SharedProps = {
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  disabled?: boolean;
};

type ButtonAsButton = SharedProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children" | "disabled"> & {
    href?: undefined;
  };

type ButtonAsLink = SharedProps &
  Omit<ComponentPropsWithoutRef<"a">, "className" | "children" | "href"> & {
    href: string;
  };

export type ButtonProps = (ButtonAsButton | ButtonAsLink) & {
  /** Filled primary or bordered secondary. Text links use `TextLink`. */
  variant?: "primary" | "secondary";
};

const PRIMARY_FG = "#f2ede7";
const PRIMARY_FG_DISABLED = "rgba(242,237,231,0.4)";
const SECONDARY_FG = "#1c1714";
const SECONDARY_FG_DISABLED = "rgba(28,23,20,0.2)";

/**
 * REZO Button — Figma Button System (Primary / Secondary).
 * One rectangular control with a centered label only.
 *
 * Foreground color is set via inline style so it always wins over
 * global `a { color: inherit }` when the control renders as a Link.
 */
export function Button({
  children,
  className = "",
  variant = "primary",
  fullWidth = false,
  disabled = false,
  ...props
}: ButtonProps) {
  const label = typeof children === "string" ? children.trim() : children;
  if (label == null || label === "") return null;

  const width = fullWidth ? "flex w-full" : "inline-flex";

  const base = [
    width,
    "items-center justify-center whitespace-nowrap",
    "px-[var(--button-padding-x)] py-[var(--button-padding-y)]",
    "font-[family-name:var(--font-label)] font-medium uppercase",
    "text-[length:var(--button-font-size)] leading-[var(--button-line-height)]",
    "tracking-[var(--button-letter-spacing)]",
    "transition-[background-color,border-color,opacity] duration-150 ease-out",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)]",
    "disabled:pointer-events-none",
  ].join(" ");

  const variants = {
    primary: [
      "border border-transparent",
      "bg-[#1c1714]",
      "hover:bg-[#2d2420]",
      "active:bg-[#0d0b09]",
      "disabled:bg-[rgba(28,23,20,0.18)]",
    ].join(" "),
    secondary: [
      "border border-[#1c1714] bg-transparent",
      "hover:bg-[rgba(28,23,20,0.05)]",
      "active:bg-[rgba(28,23,20,0.09)]",
      "disabled:border-[rgba(28,23,20,0.2)]",
    ].join(" "),
  } as const;

  const foreground: CSSProperties = {
    color:
      variant === "primary"
        ? disabled
          ? PRIMARY_FG_DISABLED
          : PRIMARY_FG
        : disabled
          ? SECONDARY_FG_DISABLED
          : SECONDARY_FG,
  };

  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if ("href" in props && props.href) {
    const { href, ...linkProps } = props;
    if (disabled) {
      return (
        <span
          className={`${classes} pointer-events-none`}
          style={foreground}
          aria-disabled="true"
          role="link"
        >
          {label}
        </span>
      );
    }
    return (
      <Link href={href} className={classes} {...linkProps} style={{ ...linkProps.style, ...foreground }}>
        {label}
      </Link>
    );
  }

  const { type, style, ...buttonProps } = props as ButtonAsButton;
  return (
    <button
      type={type ?? "button"}
      className={classes}
      disabled={disabled}
      {...buttonProps}
      style={{ ...style, ...foreground }}
    >
      {label}
    </button>
  );
}
