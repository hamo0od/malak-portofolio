export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  role: string;
  tools: string[];
  coverImage: string;
  images: string[];
  documents?: { label: string; href: string }[];
  description: string;
  concept: string;
  brief: string;
  process: string[];
  outcome: string;
  learned: string;
  featured?: boolean;
};

export const categories = [
  "All",
  "Branding",
  "Exhibition / Booth Design",
  "Interior / Retail Concept",
  "Campaign Design",
  "Moodboards",
  "Academic Projects",
  "Personal Experiments"
];

export const projects: Project[] = [
  {
    slug: "pandora-retail-experience",
    title: "Pandora Retail Experience",
    category: "Interior / Retail Concept",
    year: "2026",
    role: "Retail concept, material direction, display planning",
    tools: ["3D visualization", "Material research", "Presentation boards"],
    coverImage: "/images/pandora-render-01.jpeg",
    images: ["/images/pandora-render-01.jpeg", "/images/pandora-render-02.jpeg"],
    documents: [
      { label: "Material boards", href: "/docs/pandora-material-boards.pdf" },
      { label: "Technology of materials report", href: "/docs/pandora-material-report.pdf" }
    ],
    description:
      "A jewelry retail concept that uses soft rose accents, reflective surfaces, and layered lighting to create a polished brand environment.",
    concept:
      "The space translates Pandora's feminine jewelry language into a calm retail journey with curved display islands, luminous showcases, and accent mirrors that encourage product discovery.",
    brief:
      "Design a commercial interior that supports premium product display, clear visitor circulation, and a material palette aligned with the brand identity.",
    process: [
      "Studied the brand color language and translated it into retail surfaces, counters, lighting, and wall features.",
      "Planned customer movement around a central display island with clear sightlines to the reception zone and wall showcases.",
      "Balanced soft rose elements with cream marble, glass, and metallic reflections so the products remain the visual focus."
    ],
    outcome:
      "A presentation-ready retail interior with rendered perspectives and supporting material documentation.",
    learned:
      "Retail design needs both atmosphere and discipline: lighting, proportions, display height, and circulation all have to work before decoration can feel premium.",
    featured: true
  },
  {
    slug: "equestrian-lounge-spatial-model",
    title: "Equestrian Lounge Spatial Model",
    category: "Exhibition / Booth Design",
    year: "2025",
    role: "Concept model, furniture scale study, scenic storytelling",
    tools: ["Physical model", "Hand craft", "Moodboard development"],
    coverImage: "/images/stable-model-wide.jpeg",
    images: [
      "/images/stable-model-wide.jpeg",
      "/images/stable-model-01.jpeg",
      "/images/stable-model-02.jpeg",
      "/images/residential-render-01.jpeg"
    ],
    description:
      "A spatial model exploring an intimate lounge beside an equestrian scene, combining natural textures, transparent partitions, and narrative wall art.",
    concept:
      "The project frames a quiet retreat where interior comfort meets the movement and character of horses, using warm wood tones and a controlled scenic view.",
    brief:
      "Create a scaled environment that communicates mood, layout, material identity, and spatial storytelling through physical construction.",
    process: [
      "Built a physical room model with seating, wall art, plants, and a transparent edge to create a relationship between interior and exterior.",
      "Used horse imagery as the main emotional anchor, then repeated warm wood and natural greens across the space.",
      "Extended the idea into a rendered interior perspective to test atmosphere, lighting, and window composition."
    ],
    outcome:
      "A complete concept model and visual direction for a warm, narrative interior experience.",
    learned:
      "Physical models make scale and visitor viewpoint easier to judge, especially when a concept depends on scene framing and material contrast.",
    featured: true
  },
  {
    slug: "studio-apartment-interior",
    title: "Studio Apartment Interior",
    category: "Academic Projects",
    year: "2025",
    role: "Interior planning, technical drawing, rendering",
    tools: ["AutoCAD", "3D visualization", "Presentation boards"],
    coverImage: "/images/residential-render-02.jpeg",
    images: [
      "/images/residential-render-02.jpeg",
      "/images/apartment-plan-sections.jpeg",
      "/images/residential-model-01.jpeg",
      "/images/residential-model-02.jpeg"
    ],
    documents: [{ label: "Studio apartment board", href: "/docs/studio-apartment-board-design.pdf" }],
    description:
      "A compact residential project with plan, section, model, and rendered views focused on calm materials and efficient living zones.",
    concept:
      "The apartment uses soft neutral surfaces, warm wood, and open planning to make a small home feel organized, bright, and lived-in.",
    brief:
      "Develop an apartment layout with clear furniture placement, technical sections, and visualizations that explain both function and mood.",
    process: [
      "Drafted plans and sections to resolve kitchen, living, dining, and sleeping relationships.",
      "Used a physical model to test massing, openings, exterior edges, and site context.",
      "Created interior render views to show how furniture, lighting, and surface color affect the final atmosphere."
    ],
    outcome:
      "A coordinated academic design package combining technical drawings, model photographs, and rendered interior views.",
    learned:
      "Good residential work depends on repeated checks between drawing, model, and render because each format reveals a different design issue.",
    featured: true
  },
  {
    slug: "faculty-ground-floor-layout",
    title: "Faculty Ground Floor Layout",
    category: "Academic Projects",
    year: "2025",
    role: "Space planning, furnished plan, section drawing",
    tools: ["AutoCAD", "Technical drafting", "Furniture layout"],
    coverImage: "/images/faculty-plan-board.jpeg",
    images: ["/images/faculty-plan-board.jpeg"],
    description:
      "A furnished planning board for a faculty ground floor, showing functional zones, circulation, and sectional relationships.",
    concept:
      "The drawing organizes shared faculty spaces into legible furnished zones while keeping the technical sheet clean and readable.",
    brief:
      "Prepare a scaled plan and section sheet that communicates room use, furniture placement, and building relationships.",
    process: [
      "Arranged furnished spaces by function and expected circulation.",
      "Prepared a sheet layout with title block, north arrow, scale, and key notes.",
      "Used section information to clarify vertical relationships and furniture proportions."
    ],
    outcome:
      "A clear technical presentation sheet suitable for academic review and portfolio documentation.",
    learned:
      "Technical boards need hierarchy as much as accuracy; viewers should understand the drawing before they inspect the details."
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
