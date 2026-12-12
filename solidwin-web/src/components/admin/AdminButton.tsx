"use client";

import clsx from "clsx";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./AdminButton.module.css";

type AdminButtonVariant = "primary" | "secondary" | "danger";
type AdminButtonSize = "sm" | "md";

interface BaseProps {
  variant?: AdminButtonVariant;
  size?: AdminButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  title?: string;
  "aria-label"?: string;
};

export function AdminButton(props: ButtonProps | LinkProps) {
  const { variant = "secondary", size = "md", className, children } = props;
  const classes = clsx(styles.button, styles[variant], styles[size], className);

  if (props.href !== undefined) {
    const { href, target, rel, title, "aria-label": ariaLabel } = props;
    return (
      <Link href={href} target={target} rel={rel} title={title} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    href: _h,
    type = "button",
    ...rest
  } = props;
  void [_v, _s, _c, _ch, _h];

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
