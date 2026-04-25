import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { PageHeader } from "@/components/layout/PageHeader";
import { SectionPanel } from "@/components/layout/SectionPanel";
import { Button } from "@/components/ui/button";
import { mentors } from "@/lib/futuriq-data";

type MentorPageProps = {
  params: {
    slug: string;
  };
};

export default function MentorPage({ params }: MentorPageProps) {
  const mentor =
    mentors.find((item) => item.slug === params.slug) ??
    mentors[0];

  return (
    <>
      <Link
        href="/mentors"
        className="mb-6 inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to mentors
      </Link>
      <PageHeader
        eyebrow={mentor.specialty}
        title={mentor.name}
        description={mentor.detail}
      >
        <Button className="bg-white text-black hover:bg-neutral-200">
          Request session
        </Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-2">
        <SectionPanel title="How this mentor helps">
          <p className="text-sm leading-6 text-neutral-400">
            Use this profile as the home for scheduling, preparation prompts,
            shared notes, and follow-up actions once mentor matching is wired to
            the backend.
          </p>
        </SectionPanel>
        <SectionPanel title="Prep checklist">
          <ul className="space-y-3 text-sm text-neutral-300">
            <li>Bring one decision you want to make.</li>
            <li>Share the current metric or constraint.</li>
            <li>Leave with a next action and owner.</li>
          </ul>
        </SectionPanel>
      </div>
    </>
  );
}
