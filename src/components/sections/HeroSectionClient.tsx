"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, Download } from "lucide-react";
import LanguageSelector from "@/components/LanguageSelector";
import ThemeToggle from "@/components/ThemeToggle";
import { CV_PATH, NAV_ITEMS, SECTION_IDS, SOCIAL_LINKS } from "@/config/site";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";

export type HeroContent = {
  brand: string;
  eyebrow: string;
  title: string;
  availability: string;
  ctaProjects: string;
  ctaContact: string;
  ctaResume: string;
  photoAlt: string;
};

/** Sections listed in the side navigation; Home is the column itself */
const SIDE_NAV = NAV_ITEMS.filter(
  (item) => item.href !== `#${SECTION_IDS.home}`,
);

// The column rises in with a CSS animation (.hero-rise in globals.css), not
// with motion: CSS runs before hydration, so the name and the photo, the LCP
// candidates, paint right away instead of waiting for JavaScript.
const heroDelay = (slot: number) =>
  ({ "--hero-delay": `${0.05 + slot * 0.07}s` }) as CSSProperties;

type HeroSectionClientProps = {
  content: HeroContent;
  /** Id of the first right-column block; while it is in view no item is highlighted */
  overviewId: string;
};

/**
 * Home page identity column. From lg it sticks to the viewport next to the
 * scrolling sections and carries the section navigation (the top navbar is
 * hidden on the home page there). Below lg it is the top of the page.
 */
export default function HeroSectionClient({
  content,
  overviewId,
}: HeroSectionClientProps) {
  const tNav = useTranslations("Common.nav");
  const tA11y = useTranslations("Common.a11y");
  const active = useActiveSection([
    overviewId,
    ...SIDE_NAV.map((item) => item.href.slice(1)),
  ]);

  return (
    <section
      id={SECTION_IDS.home}
      className="flex scroll-mt-24 flex-col pb-10 pt-8 sm:pt-12 lg:sticky lg:top-0 lg:h-dvh lg:justify-between lg:py-14 xl:py-16 lg:[@media(max-height:640px)]:static lg:[@media(max-height:640px)]:h-auto lg:[@media(max-height:760px)]:py-10"
    >
      <div>
        <div className="flex items-center gap-4">
          <div
            style={heroDelay(0)}
            className="hero-rise relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-border bg-surface"
          >
            <Image
              src="/avatar.jpg"
              alt={content.photoAlt}
              fill
              className="object-cover object-top"
              sizes="64px"
              priority
              fetchPriority="high"
            />
          </div>
          <div style={heroDelay(1)} className="hero-rise min-w-0">
            <p className="font-display text-4xl font-semibold tracking-tight text-foreground xl:text-[2.75rem] xl:leading-tight">
              {content.brand}
            </p>
            <p className="mt-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-brand">
              {content.eyebrow}
            </p>
          </div>
        </div>

        <h1
          style={heroDelay(2)}
          className="hero-rise mt-6 max-w-md font-display text-xl font-semibold leading-snug text-text-secondary xl:text-2xl"
        >
          {content.title}
        </h1>
        <p
          style={heroDelay(3)}
          className="hero-rise mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/70 px-3 py-1 text-xs font-medium text-text-secondary"
        >
          <span className="h-2 w-2 rounded-full bg-accent-green" aria-hidden />
          {content.availability}
        </p>

        <nav
          aria-label={tA11y("primaryNav")}
          style={heroDelay(4)}
          className="hero-rise mt-10 hidden lg:block lg:[@media(max-height:760px)]:mt-6"
        >
          <ul className="flex flex-col">
            {SIDE_NAV.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className="group flex w-fit items-center gap-4 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "h-px transition-all duration-300 group-hover:w-14 group-hover:bg-foreground motion-reduce:transition-none",
                        isActive ? "w-14 bg-brand" : "w-7 bg-text-muted",
                      )}
                    />
                    <span
                      className={cn(
                        "text-xs font-semibold uppercase tracking-[0.18em] transition-colors group-hover:text-foreground",
                        isActive ? "text-brand" : "text-text-muted",
                      )}
                    >
                      {tNav(item.labelKey)}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          style={heroDelay(5)}
          className="hero-rise mt-8 lg:mt-10 lg:[@media(max-height:760px)]:mt-6"
        >
          <div className="flex flex-wrap gap-3">
            <Link
              href={`#${SECTION_IDS.projects}`}
              className="btn btn-primary btn-sm"
            >
              {content.ctaProjects}
              <ArrowRight className="btn-icon h-4 w-4" aria-hidden />
            </Link>
            <Link
              href={`#${SECTION_IDS.contact}`}
              className="btn btn-outline btn-sm"
            >
              {content.ctaContact}
            </Link>
            <a
              href={CV_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <Download
                className="btn-icon btn-icon-down h-4 w-4"
                aria-hidden
              />
              {content.ctaResume}
            </a>
          </div>
        </div>
      </div>

      <div style={heroDelay(6)} className="hero-rise mt-8">
        <div className="flex items-center gap-1">
          <ul className="flex items-center gap-1">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-lg p-2.5 text-muted-foreground transition-colors hover:bg-surface hover:text-brand"
                  aria-label={social.label}
                >
                  <social.icon size={20} strokeWidth={1.75} />
                </a>
              </li>
            ))}
          </ul>
          {/* Below lg the top navbar carries these */}
          <div className="ml-2 hidden items-center gap-1 border-l border-border pl-3 lg:flex">
            <LanguageSelector placement="up" />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </section>
  );
}
