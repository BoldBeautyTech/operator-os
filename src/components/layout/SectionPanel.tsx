import type { ReactNode } from "react";

type SectionPanelProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function SectionPanel({
  title,
  description,
  children,
}: SectionPanelProps) {
  return (
    <section className="rounded-lg border border-white/10 bg-[#141417]">
      <div className="border-b border-white/10 px-5 py-4">
        <h2 className="text-base font-semibold text-white">{title}</h2>
        {description ? (
          <p className="mt-1 text-sm text-neutral-400">{description}</p>
        ) : null}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}
