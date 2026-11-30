import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { SectionHeader } from "./SectionHeader";

export { SectionHeader };

export function Section({
  id,
  children,
  className,
  innerClassName,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 border-t border-border/60 py-16 md:py-20 lg:scroll-mt-0",
        className,
      )}
    >
      {/* Width comes from the home page column (see page.tsx) */}
      <div className={innerClassName}>{children}</div>
    </section>
  );
}
