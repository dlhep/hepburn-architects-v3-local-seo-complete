import type { Metadata } from "next";
import { ProjectsFilter } from "@/components/ProjectsFilter";

export const metadata: Metadata = {
  title: "Residential Architecture Projects",
  description:
    "Explore example residential project types including extensions, loft conversions, new homes, HMOs, conversions, garden rooms and remodelling.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <section className="section">
      <div className="shell page-intro">
        <small className="eyebrow">Project portfolio</small>
        <h1>Explore residential projects by type.</h1>
        <p>
          Filter the portfolio to explore extensions, loft conversions, new homes,
          conversions, garden rooms, remodelling and small residential developments.
        </p>
      </div>
      <div className="shell">
        <ProjectsFilter />
      </div>
    </section>
  );
}
