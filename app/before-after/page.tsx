import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export const metadata: Metadata = {
  title: "House Extension Before and After Ideas",
  description:
    "Explore interactive before-and-after examples for house extensions, bungalow remodelling, loft conversions and residential transformations.",
  alternates: { canonical: "/before-after" },
};

const examples = [
  {
    title: "Contemporary Rear Extension",
    location: "Family home transformation",
    before: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1500&q=82",
    after: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1500&q=88",
    beforeAlt: "Traditional detached house before a proposed contemporary rear extension",
    afterAlt: "Modern glazed rear extension with landscaped garden",
  },
  {
    title: "Bungalow Remodelling",
    location: "Whole-house upgrade",
    before: "https://images.unsplash.com/photo-1576941089067-2de3c901e126?auto=format&fit=crop&w=1500&q=82",
    after: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1500&q=88",
    beforeAlt: "Existing bungalow before architectural remodelling",
    afterAlt: "Contemporary remodelled bungalow with large glazing",
  },
  {
    title: "Side and Rear Addition",
    location: "Suburban home",
    before: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1500&q=82",
    after: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1500&q=88",
    beforeAlt: "Suburban house before side and rear extension works",
    afterAlt: "Contemporary side and rear house extension",
  },
];

export default function BeforeAfterPage() {
  return (
    <section className="section">
      <div className="shell page-intro">
        <small className="eyebrow">Before and after</small>
        <h1>See how thoughtful design can transform a home.</h1>
        <p>
          These interactive examples illustrate the difference that improved
          proportions, glazing, materials and landscaping can make. They are
          representative project examples rather than photographs of the same property.
        </p>
      </div>

      <div className="shell before-after-grid">
        {examples.map((example) => (
          <BeforeAfterSlider key={example.title} {...example} />
        ))}
      </div>

      <div className="shell content-cta">
        <h2>Planning a transformation of your own?</h2>
        <p>
          Use the fee calculator for an early guide or speak directly with Hepburn
          Architects about the property and likely approval route.
        </p>
        <Link className="btn primary" href="/estimate">
          Get an indicative fee <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}
