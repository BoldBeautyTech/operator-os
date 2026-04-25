import { Settings } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { SectionPanel } from "@/components/layout/SectionPanel";
import { settingsSections } from "@/lib/futuriq-data";

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Workspace controls"
        title="Settings"
        description="Account, cohort, notification, integration, and workspace configuration will live here."
      />

      <SectionPanel title="Configuration areas">
        <div className="divide-y divide-white/10 rounded-lg border border-white/10">
          {settingsSections.map((section) => (
            <div
              key={section}
              className="flex items-center justify-between bg-[#0A0A0B] px-4 py-4 first:rounded-t-lg last:rounded-b-lg"
            >
              <div className="flex items-center gap-3">
                <Settings className="h-4 w-4 text-neutral-500" />
                <span className="text-sm font-medium text-white">{section}</span>
              </div>
              <span className="text-xs text-neutral-500">Not configured</span>
            </div>
          ))}
        </div>
      </SectionPanel>
    </>
  );
}
