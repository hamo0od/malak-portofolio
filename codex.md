# Codex Task: Build Dynamic Portfolio Website for Malak

Create a dynamic, catchy, modern portfolio website for **Malak**, a 4th-year Applied Arts graduate/student. The site should help her apply to creative agencies like Allamz and show her work professionally.

## Tech Stack

Use:

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion / Motion for animation
- MDX or JSON-based project data
- Responsive design for mobile, tablet, and desktop

Use Next.js dynamic routes for project detail pages. Next.js supports dynamic route segments like `[slug]`, and metadata should be handled using the App Router metadata API for SEO and sharing.  
Use Motion for smooth React animations and Tailwind responsive utilities for layout. Reference: Next.js dynamic routes/metadata, Motion React docs, Tailwind responsive design docs.  
Sources: Next.js docs, Motion docs, Tailwind docs. :contentReference[oaicite:0]{index=0}

---

## Website Goal

The website should feel:

- Artistic
- Clean
- Premium
- Dynamic
- Catchy
- Agency-ready
- Easy to update with new projects

It should not look like a basic student portfolio.

The design direction should combine:

- Applied arts
- Visual communication
- Branding
- Exhibition / booth design
- Product / space concepts
- Moodboards
- Sketches
- Process work
- Final renders

---

## Main Pages

### 1. Home Page `/`

Create a strong landing page with:

- Hero section:
  - Name: `Malak`
  - Title: `Applied Arts Graduate | Visual Communication & Experience Design`
  - Short tagline:
    `I turn concepts, spaces, and visuals into memorable brand experiences.`
  - CTA buttons:
    - View Work
    - Download CV
    - Contact Me

- Animated visual grid using project thumbnails
- Featured projects section
- Skills / creative disciplines
- Short “About Malak” preview
- Contact CTA at bottom

The hero should feel dynamic with subtle motion, not too much.

---

### 2. Work Page `/work`

Create a filterable project gallery.

Project categories:

- Branding
- Exhibition / Booth Design
- Interior / Retail Concept
- Campaign Design
- Moodboards
- Academic Projects
- Personal Experiments

Each project card should include:

- Image
- Project title
- Category
- Year
- Short description
- Hover animation
- Link to project detail page

---

### 3. Project Detail Page `/work/[slug]`

Each project should be dynamic from data.

Include:

- Project title
- Category
- Year
- Role
- Tools used
- Hero image
- Concept statement
- Problem / brief
- Design process
- Moodboard images
- Sketches
- Final outcome images
- What I learned
- Next / previous project navigation

---

### 4. About Page `/about`

Include:

- Short professional bio
- Education
- Creative interests
- Tools
- Design philosophy
- Small personal creative statement

Suggested copy:

`I am a final-year Applied Arts student interested in visual communication, branding, spatial experiences, and production design. I enjoy building visual stories from research, sketches, moodboards, and materials into complete design presentations.`

---

### 5. Contact Page `/contact`

Include:

- Email button
- WhatsApp button
- Behance link
- Instagram link
- LinkedIn link
- Simple contact form UI

The form can be frontend-only unless backend is already configured.

---

## Dynamic Content Requirement

Create a file:

`data/projects.ts`

Example structure:

```ts
export const projects = [
  {
    slug: "brand-activation-booth",
    title: "Brand Activation Booth Concept",
    category: "Exhibition / Booth Design",
    year: "2026",
    role: "Concept Design, Moodboard, Layout",
    tools: ["Photoshop", "Illustrator", "SketchUp"],
    coverImage: "/projects/booth/cover.jpg",
    images: [
      "/projects/booth/01.jpg",
      "/projects/booth/02.jpg",
      "/projects/booth/03.jpg"
    ],
    description: "A brand activation concept focused on visitor flow, material identity, and visual storytelling.",
    brief: "Design an engaging brand experience for a temporary booth.",
    process: "Research, moodboard, sketches, layout exploration, material selection, and final visualization.",
    outcome: "A complete presentation-ready booth concept.",
    featured: true
  }
]