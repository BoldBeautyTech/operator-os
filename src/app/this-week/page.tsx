import { CheckCircle2 } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { SectionPanel } from "@/components/layout/SectionPanel";
import { Badge } from "@/components/ui/badge";
import { weeklyPriorities } from "@/lib/futuriq-data";

export default function ThisWeekPage() {
  return (
    <>
      <PageHeader
        eyebrow="Weekly rhythm"
        title="This Week"
        description="Plan the highest-leverage work, keep momentum visible, and turn founder energy into clear next actions."
      />

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionPanel title="Weekly score" description="Current operating pace.">
          <div className="space-y-5">
            {["Focus defined", "Pipeline inspected", "Mentor notes captured"].map(
              (item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  <span className="text-sm text-neutral-200">{item}</span>
                </div>
              ),
            )}
          </div>
        </SectionPanel>

        <SectionPanel
          title="Priority stack"
          description="Three decisions or actions to complete before Friday."
        >
          <div className="space-y-3">
            {weeklyPriorities.map((priority) => (
              <div
                key={priority.title}
                className="rounded-lg border border-white/10 bg-[#0A0A0B] p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-medium text-white">{priority.title}</h2>
                    <p className="mt-1 text-sm text-neutral-400">
                      {priority.detail}
                    </p>
                  </div>
                  <Badge className="bg-white/10 text-neutral-200">
                    {priority.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </SectionPanel>
      </div>
    </>
  );
}
