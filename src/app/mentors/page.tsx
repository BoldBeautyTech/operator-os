import Link from "next/link";

import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { mentors } from "@/lib/futuriq-data";

export default function MentorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Expert support"
        title="Mentors"
        description="A curated bench of operators and coaches to help founders unblock strategy, positioning, revenue, and execution."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {mentors.map((mentor) => (
          <Link
            key={mentor.slug}
            href={`/mentors/${mentor.slug}`}
            className="rounded-lg border border-white/10 bg-[#141417] p-5 transition-colors hover:border-white/20 hover:bg-[#19191d]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-white/10 text-sm font-semibold text-white">
              {mentor.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>
            <h2 className="mt-5 text-lg font-semibold text-white">{mentor.name}</h2>
            <Badge className="mt-3 bg-white/10 text-neutral-200">
              {mentor.specialty}
            </Badge>
            <p className="mt-4 text-sm leading-6 text-neutral-400">
              {mentor.detail}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}
