"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useQuoteBasket } from "@/lib/cms/basket-store";
import {
  businessDivisions,
  detectActiveDivision,
  primaryNav,
  quoteHref,
  siteConfig,
} from "@/lib/site-config";
import { Container } from "./Container";
import styles from "./Header.module.css";

function SolidwinChevronMark() {
  return (
    <svg
      width="20"
      height="12"
      viewBox="0 0 24 14"
      fill="none"
      aria-hidden="true"
      className={styles.divisionMark}
    >
      <path
        d="M2 12L12 2L22 12"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { count } = useQuoteBasket();

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/superadmin")) {
    return null;
  }

  const activeDivision = detectActiveDivision(pathname);

  const isCorporateActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const isSubNavActive = (href: string) => {
    return pathname === href;
  };

  return (
    <header className={styles.headerWrapper}>
      {/* Row 1: Top Utility / Brand Bar */}
      <div className={styles.topBar}>
        <Container className={styles.inner}>
          <div className={styles.brandGroup}>
            <Link
              href="/"
              className={styles.brand}
              aria-label={`${siteConfig.name} home`}
              onClick={() => setOpen(false)}
            >
              <Image
                src="/logo-on-light.png"
                alt={siteConfig.name}
                width={200}
                height={48}
                priority
                unoptimized
                className={styles.logo}
              />
            </Link>

            {activeDivision && (
              <Link
                href="/"
                className={styles.backHomeLink}
                onClick={() => setOpen(false)}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Solidwin Home</span>
              </Link>
            )}
          </div>

          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden="true" className={styles.burger} />
          </button>

          <nav
            id="primary-nav"
            aria-label={activeDivision ? `${activeDivision.shortName} navigation` : "Primary"}
            className={clsx(styles.nav, open && styles.navOpen)}
          >
            {/* Corporate Nav Links ONLY when NOT inside a division */}
            {!activeDivision ? (
              <ul className={styles.list}>
                {primaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={clsx(styles.link, isCorporateActive(item.href) && styles.active)}
                      aria-current={isCorporateActive(item.href) ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className={styles.divisionHeaderContext}>
                <span className={styles.divisionContextBadge}>
                  {activeDivision.shortName}
                </span>
                {/* Mobile-only division sub-nav inside hamburger */}
                <ul className={styles.mobileSubList}>
                  {activeDivision.subNav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={clsx(
                          styles.link,
                          isSubNavActive(item.href) && styles.active
                        )}
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className={styles.navActions}>
              <Link
                href="/quotation-basket"
                className={styles.basketLink}
                onClick={() => setOpen(false)}
              >
                <ShoppingBag size={16} aria-hidden="true" />
                <span>Basket ({count})</span>
              </Link>
              <Button
                href={activeDivision ? activeDivision.quoteHref : quoteHref}
                size="sm"
                withArrow
              >
                Request a Quote
              </Button>
            </div>
          </nav>
        </Container>
      </div>

      {/* Row 2: 4-Business Divisions Switcher Bar */}
      <div className={styles.divisionsBar} aria-label="Business Divisions">
        <Container className={styles.divisionsInner}>
          {businessDivisions.map((div) => {
            const isCurrent = activeDivision?.id === div.id;
            return (
              <Link
                key={div.id}
                href={div.basePath}
                className={clsx(
                  styles.divisionTab,
                  isCurrent && styles.divisionTabActive
                )}
                aria-current={isCurrent ? "true" : undefined}
              >
                <SolidwinChevronMark />
                <span className={styles.divisionTabText}>
                  <span className={styles.divisionTabEyebrow}>{div.eyebrow}</span>
                  <span className={styles.divisionTabName}>{div.name}</span>
                </span>
              </Link>
            );
          })}
        </Container>
      </div>

      {/* Row 3: Dedicated Division Sub-Navigation (ONLY inside a business division) */}
      {activeDivision && (
        <nav
          className={styles.subNavBar}
          aria-label={`${activeDivision.shortName} subsections`}
        >
          <Container className={styles.subNavInner}>
            <ul className={styles.subNavList}>
              {activeDivision.subNav.map((item) => {
                const active = isSubNavActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={clsx(
                        styles.subNavLink,
                        active && styles.subNavLinkActive
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
