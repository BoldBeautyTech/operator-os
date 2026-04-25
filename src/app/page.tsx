import { ArrowUpRight, CalendarDays } from "lucide-react";

import { MetricCard } from "@/components/layout/MetricCard";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionPanel } from "@/components/layout/SectionPanel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  homeMetrics,
  liveSessions,
  pipelineStages,
  weeklyPriorities,
} from "@/lib/futuriq-data";

export default function Home() {
  return (
    <>
      <PageHeader
        eyebrow="Founder command center"
        title="Good morning, Founder."
        description="A clean view of this week's priorities, pipeline movement, live rooms, and the next operating decisions that deserve your attention."
      >
        <Button className="bg-white text-black hover:bg-neutral-200">
          <CalendarDays className="h-4 w-4" />
          Plan week
        </Button>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {homeMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <SectionPanel
          title="This week's operating priorities"
          description="The minimum useful work that keeps the business moving."
        >
          <div className="space-y-3">
            {weeklyPriorities.map((priority) => (
              <div
                key={priority.title}
                className="rounded-lg border border-white/10 bg-[#0A0A0B] p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-medium text-white">{priority.title}</h3>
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

        <SectionPanel title="Live rooms" description="Upcoming cohort moments.">
          <div className="space-y-4">
            {liveSessions.map((session) => (
              <div key={session.title} className="flex gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                <div>
                  <p className="text-sm font-medium text-white">{session.title}</p>
                  <p className="text-xs text-neutral-500">
                    {session.time} · {session.host}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </SectionPanel>
      </div>

      <SectionPanel
        title="Pipeline snapshot"
        description="A quick read on where revenue is sitting."
      >
        <div className="grid gap-3 md:grid-cols-4">
          {pipelineStages.map((stage) => (
            <div
              key={stage.stage}
              className="rounded-lg border border-white/10 bg-[#0A0A0B] p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-neutral-400">{stage.stage}</p>
                <ArrowUpRight className="h-4 w-4 text-neutral-600" />
              </div>
              <p className="mt-3 text-2xl font-semibold text-white">
                {stage.count}
              </p>
              <p className="mt-1 text-xs text-neutral-500">{stage.value}</p>
            </div>
          ))}
        </div>
      </SectionPanel>
    </>
  );
}
