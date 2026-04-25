import { FileText, FolderOpen } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { SectionPanel } from "@/components/layout/SectionPanel";
import { Badge } from "@/components/ui/badge";
import { assets } from "@/lib/futuriq-data";

export default function AssetsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Founder knowledge base"
        title="Asset Library"
        description="Templates, worksheets, notes, and operating documents that founders can reuse across the cohort journey."
      />

      <SectionPanel
        title="Recent assets"
        description="A simple library view ready for Supabase-backed storage."
      >
        <div className="grid gap-3 md:grid-cols-2">
          {assets.map((asset) => (
            <div
              key={asset.name}
              className="flex items-start gap-4 rounded-lg border border-white/10 bg-[#0A0A0B] p-4"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10">
                {asset.type === "Worksheet" ? (
                  <FolderOpen className="h-5 w-5 text-neutral-300" />
                ) : (
                  <FileText className="h-5 w-5 text-neutral-300" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-medium text-white">{asset.name}</h2>
                <p className="mt-1 text-xs text-neutral-500">{asset.updated}</p>
              </div>
              <Badge className="bg-white/10 text-neutral-200">{asset.type}</Badge>
            </div>
          ))}
        </div>
      </SectionPanel>
    </>
  );
}
