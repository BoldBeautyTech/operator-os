import { PageHeader } from "@/components/layout/PageHeader";
import { SectionPanel } from "@/components/layout/SectionPanel";
import { progressMilestones } from "@/lib/futuriq-data";

export default function ProgressPage() {
  return (
    <>
      <PageHeader
        eyebrow="Cohort milestones"
        title="Progress"
        description="Track completion across founder profile setup, execution flows, mentor work, and operating rituals."
      />

      <SectionPanel
        title="Milestone progress"
        description="A visual checkpoint list for the founder journey."
      >
        <div className="space-y-5">
          {progressMilestones.map((milestone) => (
            <div key={milestone.label}>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-white">{milestone.label}</span>
                <span className="text-neutral-400">{milestone.progress}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-emerald-400"
                  style={{ width: milestone.progress }}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionPanel>
    </>
  );
}
