import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { PageHeader } from "@/components/layout/PageHeader";
import { SectionPanel } from "@/components/layout/SectionPanel";
import { flows } from "@/lib/futuriq-data";

type FlowPageProps = {
  params: {
    slug: string;
  };
};

export default function FlowPage({ params }: FlowPageProps) {
  const flow =
    flows.find((item) => item.slug === params.slug) ??
    flows[0];

  return (
    <>
      <Link
        href="/flows"
        className="mb-6 inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to flows
      </Link>
      <PageHeader
        eyebrow={flow.category}
        title={flow.title}
        description={flow.detail}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr]">
        <SectionPanel
          title="Flow agenda"
          description="The first version of the guided work sequence."
        >
          <div className="space-y-4">
            {["Frame the current reality", "Make the operating decision", "Capture next action"].map(
              (step) => (
                <div key={step} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  <span className="text-sm text-neutral-200">{step}</span>
                </div>
              ),
            )}
          </div>
        </SectionPanel>

        <SectionPanel title="Session details">
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-neutral-500">Duration</dt>
              <dd className="mt-1 text-white">{flow.duration}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Output</dt>
              <dd className="mt-1 text-white">One documented founder decision</dd>
            </div>
          </dl>
        </SectionPanel>
      </div>
    </>
  );
}
