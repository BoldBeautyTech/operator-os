import Link from "next/link";
import { Clock } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { flows } from "@/lib/futuriq-data";

export default function FlowsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guided execution"
        title="Flow Library"
        description="Structured founder workflows for sharpening decisions, reviewing revenue, and keeping the business operating with less drag."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {flows.map((flow) => (
          <Link
            key={flow.slug}
            href={`/flows/${flow.slug}`}
            className="rounded-lg border border-white/10 bg-[#141417] p-5 transition-colors hover:border-white/20 hover:bg-[#19191d]"
          >
            <Badge className="bg-white/10 text-neutral-200">{flow.category}</Badge>
            <h2 className="mt-5 text-lg font-semibold text-white">{flow.title}</h2>
            <p className="mt-2 min-h-16 text-sm leading-6 text-neutral-400">
              {flow.detail}
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-neutral-500">
              <Clock className="h-4 w-4" />
              {flow.duration}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
