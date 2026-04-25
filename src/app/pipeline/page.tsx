import { MetricCard } from "@/components/layout/MetricCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionPanel } from "@/components/layout/SectionPanel";
import { pipelineStages } from "@/lib/futuriq-data";

export default function PipelinePage() {
  return (
    <>
      <PageHeader
        eyebrow="Revenue operating view"
        title="Pipeline"
        description="A focused board for opportunity volume, value, and where founder attention should go next."
      />

      <div className="grid gap-4 md:grid-cols-4">
        {pipelineStages.map((stage) => (
          <MetricCard
            key={stage.stage}
            label={stage.stage}
            value={stage.count}
            detail={`${stage.value} in potential revenue`}
          />
        ))}
      </div>

      <SectionPanel
        title="Stage movement"
        description="A lightweight table that can become the live CRM surface."
      >
        <div className="overflow-hidden rounded-lg border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0A0A0B] text-neutral-500">
              <tr>
                <th className="px-4 py-3 font-medium">Stage</th>
                <th className="px-4 py-3 font-medium">Opportunities</th>
                <th className="px-4 py-3 font-medium">Value</th>
                <th className="px-4 py-3 font-medium">Focus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-neutral-300">
              {pipelineStages.map((stage) => (
                <tr key={stage.stage}>
                  <td className="px-4 py-3 text-white">{stage.stage}</td>
                  <td className="px-4 py-3">{stage.count}</td>
                  <td className="px-4 py-3">{stage.value}</td>
                  <td className="px-4 py-3">Next action clarity</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionPanel>
    </>
  );
}
