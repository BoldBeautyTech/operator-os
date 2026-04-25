import { Video } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { SectionPanel } from "@/components/layout/SectionPanel";
import { Button } from "@/components/ui/button";
import { liveSessions } from "@/lib/futuriq-data";

export default function LivePage() {
  return (
    <>
      <PageHeader
        eyebrow="Cohort connection"
        title="Live Room"
        description="The place for cohort calls, clinics, co-working rooms, and shared founder sessions."
      >
        <Button className="bg-white text-black hover:bg-neutral-200">
          <Video className="h-4 w-4" />
          Join room
        </Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="flex min-h-[360px] items-center justify-center rounded-lg border border-white/10 bg-[#141417]">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
              <Video className="h-7 w-7 text-white" />
            </div>
            <h2 className="mt-5 text-lg font-semibold text-white">
              Live room preview
            </h2>
            <p className="mt-2 max-w-md text-sm text-neutral-400">
              Video provider integration can attach here once the session model is
              wired.
            </p>
          </div>
        </section>

        <SectionPanel title="Upcoming sessions">
          <div className="space-y-4">
            {liveSessions.map((session) => (
              <div
                key={session.title}
                className="rounded-lg border border-white/10 bg-[#0A0A0B] p-4"
              >
                <h3 className="font-medium text-white">{session.title}</h3>
                <p className="mt-1 text-sm text-neutral-400">{session.time}</p>
                <p className="mt-3 text-xs text-neutral-500">
                  Hosted by {session.host}
                </p>
              </div>
            ))}
          </div>
        </SectionPanel>
      </div>
    </>
  );
}
