"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ArrowRight,
  Boxes,
  Cloud,
  Code,
  Database,
  Sparkles,
  FileCode2,
  Terminal,
  Workflow,
} from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TechChip } from "@/components/ui/TechChip";
import { chipCascade, staggerContainer, staggerItem } from "@/lib/animation";
import { SECTION_IDS, type SkillGroupId } from "@/config/site";
import type { TechIconId } from "@/lib/techIcons";

const GROUP_ICONS: Record<SkillGroupId, LucideIcon> = {
  containers: Boxes,
  cicd: Workflow,
  iac: FileCode2,
  cloud: Cloud,
  linux: Terminal,
  observability: Activity,
  data: Database,
  dev: Code,
  ai: Sparkles,
};

export type AboutContent = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  skillsTitle: string;
  stats: { value: string; label: string }[];
  groups: {
    id: SkillGroupId;
    label: string;
    skills: { key: string; label: string; icons: readonly TechIconId[] }[];
  }[];
};

type AboutSectionClientProps = {
  content: AboutContent;
};

export default function AboutSectionClient({
  content,
}: AboutSectionClientProps) {
  return (
    <Section id={SECTION_IDS.about}>
      <SectionHeader eyebrow={content.eyebrow} title={content.title} />
      <MotionReveal delay={0.1}>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
          {content.description}
        </p>
      </MotionReveal>

      <m.dl
        className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        {content.stats.map((stat) => (
          <m.div
            key={stat.label}
            variants={staggerItem}
            className="flex flex-col bg-surface-elevated p-4 sm:p-5"
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-display text-3xl font-semibold text-brand">
              <CountUp value={stat.value} />
            </dd>
            <dd className="mt-1 text-xs leading-snug text-text-secondary sm:text-sm">
              {stat.label}
            </dd>
          </m.div>
        ))}
      </m.dl>

      <MotionReveal delay={0.15} className="mt-8">
        <Link
          href={`#${SECTION_IDS.projects}`}
          className="btn btn-outline btn-sm"
        >
          {content.cta}
          <ArrowRight className="btn-icon h-4 w-4" aria-hidden />
        </Link>
      </MotionReveal>

      <MotionReveal className="mt-14">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-text-secondary">
          {content.skillsTitle}
        </h3>
      </MotionReveal>
      {/* One row per group: label beside its chips from sm, stacked on phones */}
      <dl className="mt-4 divide-y divide-border/70 border-y border-border/70">
        {content.groups.map((group) => {
          const Icon = GROUP_ICONS[group.id];
          return (
            <div
              key={group.id}
              className="grid gap-3 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
            >
              <dt className="flex items-start gap-2.5 pt-1 font-display text-sm font-semibold text-foreground">
                <Icon
                  className="mt-px h-4 w-4 shrink-0 text-brand"
                  strokeWidth={1.75}
                  aria-hidden
                />
                {group.label}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill, si) => (
                    <m.li
                      key={skill.key}
                      custom={si}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.3 }}
                      variants={chipCascade}
                    >
                      <TechChip label={skill.label} icons={skill.icons} />
                    </m.li>
                  ))}
                </ul>
              </dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
