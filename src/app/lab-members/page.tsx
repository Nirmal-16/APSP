import Link from "next/link";
import { Plus } from "lucide-react";
import { collaboratorRoles, people, roleOrder, type Person } from "@/data/people";
import { pageMetadata } from "@/lib/seo";
import { IconMark } from "@/components/icons/icon-mark";
import { Reveal } from "@/components/motion/reveal";
import { FilterablePeopleGrid, PeopleGrid } from "@/components/people/people-grid";

export const metadata = pageMetadata({
  title: "Lab Members",
  description: "Meet the researchers and students of the group.",
  path: "/lab-members",
});

// Stable sort: by role order, then by position in data/people.ts.
const sorted = [...people].sort((a, b) => roleOrder.indexOf(a.role) - roleOrder.indexOf(b.role));
const isCollaborator = (p: Person) => collaboratorRoles.includes(p.role);

// The Principal Investigator is featured on the About page, not here.
const team = sorted.filter((p) => !p.alumni && p.role !== "Principal Investigator" && !isCollaborator(p));
const collaborators = sorted.filter((p) => !p.alumni && isCollaborator(p));
const alumni = sorted.filter((p) => p.alumni);

// `as` makes the first heading the page title.
function SectionHeading({ title, intro, as: Heading = "h2" }: { title: string; intro: string; as?: "h1" | "h2" }) {
  return (
    <Reveal className="mb-10 sm:text-center">
      <Heading className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</Heading>
      <p className="mt-2 text-pretty text-muted">{intro}</p>
    </Reveal>
  );
}

export default function LabMembersPage() {
  return (
    <div className="site-container pt-16 pb-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-24">
        <section>
          <SectionHeading as="h1" title="Lab Members" intro="Scholars and students currently in the group." />
          <FilterablePeopleGrid members={team}>
            <Reveal delay={(team.length % 4) * 0.06}>
              <Link
                href="/insights#hiring"
                className="group flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-border p-4 text-center transition-colors hover:border-primary"
              >
                <IconMark icon={Plus} size="lg" />
                <span className="font-semibold text-foreground">Join the group</span>
                <span className="text-sm text-muted">See open positions</span>
              </Link>
            </Reveal>
          </FilterablePeopleGrid>
        </section>

        {collaborators.length > 0 && (
          <section>
            <SectionHeading
              title="Collaborators & visiting researchers"
              intro="Researchers from other institutions working with the group."
            />
            <PeopleGrid members={collaborators} />
          </section>
        )}

        {alumni.length > 0 && (
          <section>
            <SectionHeading title="Alumni" intro="Former members and where they are now." />
            <PeopleGrid members={alumni} />
          </section>
        )}
      </div>
    </div>
  );
}
