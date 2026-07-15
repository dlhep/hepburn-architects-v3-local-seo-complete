"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";

type Project = {
  title: string;
  location: string;
  category: string;
  type: string;
  image: string;
  description: string;
};

const projects: Project[] = [
  {
    title: "Garden-Facing Family Extension",
    location: "Birmingham",
    category: "Extensions",
    type: "Single-storey extension",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1500&q=85",
    description: "A light-filled rear extension designed to improve the kitchen, dining space and connection to the garden."
  },
  {
    title: "Two-Storey Family Addition",
    location: "Solihull",
    category: "Extensions",
    type: "Two-storey extension",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1500&q=85",
    description: "A carefully proportioned side and rear addition creating new bedrooms and generous family living space."
  },
  {
    title: "Contemporary Loft Suite",
    location: "Harborne",
    category: "Loft Conversions",
    type: "Dormer loft conversion",
    image: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1500&q=85",
    description: "A new principal bedroom suite formed within the roof while protecting the character of the original house."
  },
  {
    title: "Courtyard Garden Room",
    location: "Moseley",
    category: "Garden Rooms",
    type: "Garden studio",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1500&q=85",
    description: "A compact studio and home office designed around privacy, daylight and permitted development constraints."
  },
  {
    title: "Low-Energy New Home",
    location: "North Yorkshire",
    category: "New Homes",
    type: "One-off house",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1500&q=85",
    description: "A contemporary rural dwelling shaped by orientation, landscape, energy performance and long-term flexibility."
  },
  {
    title: "Urban Infill Development",
    location: "Birmingham",
    category: "Developments",
    type: "Small residential development",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=85",
    description: "A compact housing proposal balancing access, parking, amenity, overlooking and local character."
  },
  {
    title: "Character Home Remodelling",
    location: "Sutton Coldfield",
    category: "Remodelling",
    type: "Whole-house remodelling",
    image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1500&q=85",
    description: "Internal reconfiguration and targeted extensions that create a clearer, more practical family home."
  },
  {
    title: "Professional HMO Conversion",
    location: "Middlesbrough",
    category: "Conversions",
    type: "HMO conversion",
    image: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1500&q=85",
    description: "A compliant shared-home layout coordinated around room standards, amenity, fire safety and licensing."
  },
  {
    title: "House-to-Flats Conversion",
    location: "West Midlands",
    category: "Conversions",
    type: "Residential subdivision",
    image: "https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1500&q=85",
    description: "A residential conversion balancing space standards, private amenity, acoustic separation and escape."
  },
  {
    title: "Rural Replacement Dwelling",
    location: "Worcestershire",
    category: "New Homes",
    type: "Replacement dwelling",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=85",
    description: "A replacement home designed to sit comfortably within its landscape while improving energy performance."
  },
  {
    title: "Stone Barn Conversion",
    location: "Teesside",
    category: "Conversions",
    type: "Barn conversion",
    image: "https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1500&q=85",
    description: "A sensitive conversion retaining the agricultural form while introducing contemporary residential accommodation."
  },
  {
    title: "Planning-Led Side Extension",
    location: "Edgbaston",
    category: "Extensions",
    type: "Side extension",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1500&q=85",
    description: "A subordinate side addition developed around street character, neighbouring amenity and internal circulation."
  }
];

const filters = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];

export function ProjectsFilter() {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(
    () => filter === "All" ? projects : projects.filter((project) => project.category === filter),
    [filter]
  );

  return (
    <>
      <div className="project-filters" role="group" aria-label="Filter projects by type">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="projects-grid expanded-projects">
        {visible.map((project) => (
          <article className="project-card" key={project.title}>
            <img
              src={project.image}
              alt={`${project.type} residential architecture example in ${project.location}`}
              loading="lazy"
            />
            <div>
              <small>{project.location} · {project.type}</small>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <span>Example project type <ArrowUpRight size={16} /></span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
