import { getTranslations } from "next-intl/server";
import HeroSectionClient, { type HeroContent } from "./HeroSectionClient";

/** Commands shown in the overview terminal; they describe how this site runs */
const TERMINAL_LINES = [
  "$ kubectl get pods -n portfolio-web",
  "portfolio-web-6d9f8c   1/1   Running",
  "$ argocd app get portfolio-web",
  "Sync Status:    Synced",
  "Health Status:  Healthy",
  "$ terraform plan",
  "No changes. Infrastructure is up-to-date.",
] as const;

/** Id of the overview block, so the side navigation can clear its highlight */
export const OVERVIEW_ID = "overview";

/** Left column of the home page: identity, navigation and calls to action */
export default async function HeroSection() {
  const t = await getTranslations("HomePage.HeroSection");

  const content: HeroContent = {
    brand: t("brand"),
    eyebrow: t("eyebrow"),
    title: t("title"),
    availability: t("availability"),
    ctaProjects: t("ctaProjects"),
    ctaContact: t("ctaContact"),
    ctaResume: t("ctaResume"),
    photoAlt: t("photoAlt"),
  };

  return <HeroSectionClient content={content} overviewId={OVERVIEW_ID} />;
}

/**
 * First block of the right column: the hero description and a static
 * terminal. Server-rendered; it rises in with the same CSS entrance as the
 * hero, so it paints before hydration.
 */
export async function HeroOverview() {
  const t = await getTranslations("HomePage.HeroSection");

  return (
    <div id={OVERVIEW_ID} className="scroll-mt-24 pb-16 pt-2 md:pb-20 lg:pt-0">
      <div className="hero-rise" style={{ animationDelay: "0.3s" }}>
        <p className="text-sm text-text-muted">{t("focusPrefix")}</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {(t.raw("focus") as string[]).map((item) => (
            <li
              key={item}
              className="rounded-md border border-border bg-surface-elevated/70 px-2.5 py-1 text-xs font-medium text-text-secondary"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      <p
        className="hero-rise mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        style={{ animationDelay: "0.35s" }}
      >
        {t("description")}
      </p>

      <div
        className="hero-rise mt-10 max-w-xl overflow-hidden rounded-xl border border-border bg-surface-elevated/80"
        style={{ animationDelay: "0.45s" }}
      >
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent-orange" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent-green" />
          <span className="ml-2 font-mono text-[11px] text-text-muted">
            ~/portfolio
          </span>
        </div>
        <pre className="overflow-x-auto px-4 py-3 font-mono text-[11.5px] leading-relaxed text-text-secondary sm:text-xs">
          {TERMINAL_LINES.map((line) =>
            line.startsWith("$") ? (
              <span key={line} className="block text-foreground">
                <span className="text-brand">$</span>
                {line.slice(1)}
              </span>
            ) : (
              <span key={line} className="block">
                {line}
              </span>
            ),
          )}
        </pre>
      </div>
    </div>
  );
}
