export const defaultBrandPage = {
  id: "page-brand",
  slug: "brand",
  navLabel: "Brand",
  title: "Built on Endurance. Shipped with ==Restraint==.",
  eyebrow: "00 // MARCO BRAND MANIFESTO",
  subtitle: "Named after the character Marco in Arthur Miller's drama A View from the Bridge—living up to every technical, creative, and leadership commitment undertaken.",
  showInNav: true,
  published: true,
  blocks: [
    {
      id: "brand-hero-art",
      type: "photo",
      imageUrl: "./brand/marco-origin-sketch.jpg",
      caption: "ORIGIN // Cross the bridge with purpose. Build what endures. — Hand-drawn chalk & ink edition.",
      aspect: "16:9",
      monochrome: false
    },
    {
      id: "brand-origin-text",
      type: "text",
      align: "left",
      heading: "From the Stage to ==the Studio==",
      body: "MARCO is not an abstract tech label. Its name is forged directly from portraying **Marco** in Arthur Miller's tragedy *A View from the Bridge*.\n\nIn the play, Marco crosses the water with nothing to prove in loud words and everything to carry in quiet duty. He is defined by endurance, dignity under pressure, and an unshakeable covenant with what he came to do—lifting the chair with one calm, decisive hand rather than wasting breath on ego.\n\nThat exact resolve drives MARCO today at the **Faculty of Applied Sciences, Wayamba University of Sri Lanka (WUSL)**: whatever software build, documentary cut, motion system, or student initiative we undertake, we see it through cleanly to completion."
    },
    {
      id: "brand-div-pillars",
      type: "divider",
      label: "01 // FOUR PILLARS"
    },
    {
      id: "brand-pillars-art",
      type: "photo",
      imageUrl: "./brand/marco-pillars-sketch.jpg",
      caption: "RESOLVE • RIGOR • VELOCITY • CINEMA — Architectural chalk grid across engineering, applied science, and 24fps craft.",
      aspect: "16:9",
      monochrome: false
    },
    {
      id: "brand-pillars-text",
      type: "text",
      align: "left",
      heading: "One Discipline, Four ==Lenses==",
      body: "**01 / RESOLVE** — Commitments are sacred. Whether debugging an edge-case production bug late into the night or re-cutting an edit until the frame lands on beat, follow-through is non-negotiable.\n\n**02 / RIGOR** — Grounded in Applied Science analytical thinking at WUSL. Systems are decomposed logically before a single line or keyframe is placed.\n\n**03 / VELOCITY** — High-speed execution through **Vibe Coding**—pairing AI velocity with React, Vite, and Python to turn real-world friction into shipped tools.\n\n**04 / CINEMA** — 24fps pacing and minimalist restraint across Premiere Pro, After Effects, DaVinci Resolve, and Sony Alpha photography. Remove everything that does not serve the story."
    },
    {
      id: "brand-div-identity",
      type: "divider",
      label: "02 // VISUAL SYSTEM"
    },
    {
      id: "brand-sheet-art",
      type: "photo",
      imageUrl: "./brand/marco-brand-sheet.jpg",
      caption: "SPEC SHEET // Title-bar M. tally mark, Obsidian #09090B surface, Signal Orange #FF4D00 accent, Plus Jakarta Sans & JetBrains Mono.",
      aspect: "16:9",
      monochrome: false
    },
    {
      id: "brand-spec-text",
      type: "text",
      align: "left",
      heading: "Palette, Type & ==Title-Bar Emblem==",
      body: "The MARCO identity pairs **Obsidian Void** (`#09090b`) and **Matte Carbon** (`#101012`) surfaces with crisp **Chalk White** (`#FAFAFA`) typography (`Plus Jakarta Sans` + `JetBrains Mono`) and a single deliberate signal color: **Signal Orange** (`#FF4D00`)—rendered as the active tally dot above the hand-drawn `M.` emblem."
    },
    {
      id: "brand-cta-buttons",
      type: "buttons",
      buttons: [
        {
          id: "btn-brand-work",
          label: "Explore Selected Work",
          href: "#projects",
          variant: "accent",
          icon: "arrow",
          visible: true
        },
        {
          id: "btn-brand-contact",
          label: "Collaborate With MARCO",
          href: "#contact",
          variant: "outline",
          icon: "mail",
          visible: true
        }
      ]
    }
  ]
};

export const portfolioData = {
  personal: {
    name: "Arosha Dissanayaka",
    displayName: "Arosha Dissanayaka",
    headline: "Founder of MARCO. — Vibe Coder, Creative Technologist & Multidisciplinary Artist",
    subheadline: "Applied Science undergraduate at Wayamba University of Sri Lanka (WUSL). Engineering practical software, directing cinema, crafting motion graphics, and leading teams.",
    university: "Wayamba University of Sri Lanka (WUSL)",
    faculty: "Faculty of Applied Sciences",
    statusBadge: "Available for collaborations",
    location: "Sri Lanka",
    bio: [
      "I work at the intersection of software engineering and visual storytelling. As an Applied Science undergraduate at WUSL, I pair analytical rigor with the speed of Vibe Coding to turn real-world problems into functional software.",
      "Outside code, I direct and edit film, design graphics, capture stills, and craft motion graphics. Across both technical builds and creative productions, I lead with clarity and aesthetic discipline."
    ],
    roles: [
      "Vibe Coder",
      "Full-Stack Developer",
      "Cinematographer",
      "Video Editor",
      "Motion Graphics Artist",
      "Applied Science Undergrad",
      "Leader at Core"
    ],
    contacts: {
      email: "hello@yourdomain.com",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      youtube: "https://youtube.com"
    }
  },

  stats: [
    { label: "Brand", value: "MARCO.", detail: "Built to Finish" },
    { label: "Discipline", value: "Code + Film", detail: "Logic & Aesthetics" },
    { label: "Works", value: "35+", detail: "Apps, Cuts & Visuals" },
    { label: "Core", value: "Leadership", detail: "Direction & Impact" }
  ],

  arsenal: {
    tech: [
      { name: "React / Vite", level: "Core", desc: "Fast, component-driven interactive web applications." },
      { name: "Vibe Coding & AI", level: "Workflow", desc: "Rapid ideation-to-production prototyping with AI tooling." },
      { name: "Tailwind CSS", level: "Interface", desc: "Minimalist, responsive interfaces with precision typography." },
      { name: "JavaScript / Python", level: "Logic", desc: "Application logic, data scripts, and API integrations." },
      { name: "Node.js & Git", level: "Systems", desc: "Backend runtime architecture and clean version control." }
    ],
    creative: [
      { name: "Premiere Pro", level: "Editorial", desc: "Narrative pacing, rhythmic cuts, and audio synchronization." },
      { name: "After Effects", level: "Motion", desc: "Kinetic typography, 2D animation, and title sequences." },
      { name: "DaVinci Resolve", level: "Color", desc: "Cinematic color grading and balanced visual tones." },
      { name: "Cinematography", level: "Camera", desc: "Framing, natural/studio lighting, and 24fps motion feel." },
      { name: "Photoshop & Illustrator", level: "Design", desc: "Brand identity, posters, and clean digital graphics." }
    ],
    leadership: [
      { name: "Student Leadership", level: "Community", desc: "Leading student teams, organizing campus initiatives, and unifying vision." },
      { name: "Creative Direction", level: "Production", desc: "Guiding video and design projects from concept through final delivery." },
      { name: "Applied Problem Solving", level: "Science", desc: "Translating complex real-world problems into direct, practical software." }
    ]
  },

  projects: [
    {
      id: "vibe-pulse",
      title: "PulseFlow: Task Cockpit",
      category: "dev",
      featured: true,
      tag: "Vibe Coding / Web App",
      summary: "A minimalist productivity workspace built to remove university workflow bottlenecks with keyboard-first navigation, local persistence, and focus timers.",
      techStack: ["React", "Tailwind CSS", "LocalStorage", "Vite"],
      demoUrl: "#",
      githubUrl: "https://github.com"
    },
    {
      id: "wusl-documentary",
      title: "Campus Chronicles: WUSL",
      category: "video",
      featured: true,
      tag: "Cinematography & Edit",
      summary: "A short documentary film capturing student life, laboratory research, and campus atmosphere at Wayamba University with deliberate pacing and grading.",
      techStack: ["Sony Alpha", "Premiere Pro", "DaVinci Resolve", "Sound Design"],
      demoUrl: "#",
      githubUrl: ""
    },
    {
      id: "motion-brand-reel",
      title: "Kinetic Velocity: Motion Pack",
      category: "motion",
      featured: true,
      tag: "Motion Graphics",
      summary: "Clean title animations, geometric transitions, and minimal HUD overlays crafted with precise curve easing and sound sync.",
      techStack: ["After Effects", "Illustrator", "Lottie"],
      demoUrl: "#",
      githubUrl: ""
    },
    {
      id: "applied-sci-data",
      title: "Lab Data Visualizer",
      category: "dev",
      featured: false,
      tag: "Applied Science / Tool",
      summary: "Analytical web utility for plotting laboratory datasets, variance metrics, and regression curves in real time.",
      techStack: ["React", "Python", "Data Plotting", "Tailwind CSS"],
      demoUrl: "#",
      githubUrl: "https://github.com"
    },
    {
      id: "visual-identity-fest",
      title: "Symposium Visual Identity",
      category: "design",
      featured: false,
      tag: "Graphic Design",
      summary: "Complete visual system for a university cultural and tech symposium: stage screens, editorial posters, and digital assets.",
      techStack: ["Photoshop", "Illustrator", "Typography"],
      demoUrl: "#",
      githubUrl: ""
    },
    {
      id: "cinematic-frames",
      title: "Golden Hour & Street Stills",
      category: "photo",
      featured: false,
      tag: "Photography",
      summary: "Monochrome and low-key portrait photography series exploring natural campus light, shadow geometry, and candid expression.",
      techStack: ["Prime Lenses", "Lightroom", "Natural Light"],
      demoUrl: "#",
      githubUrl: ""
    }
  ],

  gallery: [
    {
      title: "Anamorphic Campus Twilight",
      category: "Cinematography",
      gear: "50mm f/1.8 • 1/250s • ISO 100",
      description: "Wayamba University courtyard captured during late twilight."
    },
    {
      title: "Late Night Vibe Coding",
      category: "Workspace",
      gear: "35mm • f/2.0 • 1/60s • ISO 800",
      description: "Prototyping minimalist interfaces and refining application state."
    },
    {
      title: "Kinetic Wave Study",
      category: "Motion Graphics",
      gear: "After Effects • 60 FPS • Vector",
      description: "Procedural monochrome motion study exploring rhythm and easing."
    },
    {
      title: "Student Symposium Direction",
      category: "Leadership",
      gear: "Crew Lead • Stage & Media Production",
      description: "Coordinating production teams for the annual university symposium."
    }
  ],

  leadershipPillars: [
    {
      number: "01",
      title: "Analytical Rigor",
      desc: "Approaching ambiguity with scientific structure, hypothesis testing, and clean problem decomposition."
    },
    {
      number: "02",
      title: "Vibe Coding Velocity",
      desc: "Moving from idea to functional software at speed while keeping code clean and interfaces restrained."
    },
    {
      number: "03",
      title: "Cinematic Restraint",
      desc: "Intentional framing, disciplined pacing, and visual clarity across film, motion, and graphic design."
    },
    {
      number: "04",
      title: "Leadership at Core",
      desc: "Setting clear direction, backing teammates, and uniting creative and technical people around real goals."
    }
  ],

  siteConfig: {
    theme: {
      accentColor: "#FF4D00",
      cardRadius: "rounded-xl",
      showDotGrid: true
    },
    loader: {
      enabled: true,
      style: "sketch",
      durationMs: 1450,
      oncePerSession: false,
      tagline: "VIBE CODING • CINEMA • APPLIED SCIENCE",
      lottiePreset: "orbital",
      lottieUrl: ""
    },
    lottie: {
      enabled: true,
      sourceType: "preset",
      preset: "orbital",
      url: "",
      customJson: "",
      scope: "global",
      opacity: 0.2,
      speed: 0.75,
      blur: 0,
      loop: true,
      monochrome: false
    },
    sections: [
      {
        id: "hero",
        label: "Hero & Bento",
        visible: true,
        eyebrow: "",
        title: "",
        subtitle: ""
      },
      {
        id: "arsenal",
        label: "Code & Cinema Arsenal",
        visible: true,
        eyebrow: "02 / Toolkit",
        title: "Code & Cinema Arsenal==.==",
        subtitle: "Software speed paired with visual restraint."
      },
      {
        id: "projects",
        label: "Creations & Productions",
        visible: true,
        eyebrow: "03 / Selected Work",
        title: "Creations & Productions==.==",
        subtitle: "Practical software solutions, documentaries, motion packages, and visual identities."
      },
      {
        id: "reel",
        label: "Visual Rhythm & Stills",
        visible: true,
        eyebrow: "04 / Lens & Motion",
        title: "Visual Rhythm & Stills==.==",
        subtitle: "Cinematography, natural campus light, motion tests, and live direction."
      },
      {
        id: "leadership",
        label: "Leader at Core",
        visible: true,
        eyebrow: "05 / Ethos",
        title: "Leader at Core==.==",
        subtitle: "Leadership is removing friction, setting a high aesthetic bar, and uniting people around meaningful work."
      }
    ],
    navbar: {
      brandText: "Marco",
      showUniversityTag: false,
      universityTag: "",
      showCta: true,
      ctaLabel: "Collaborate",
      ctaHref: "#contact",
      links: [
        { id: "about", label: "Overview", href: "#about", visible: true },
        { id: "arsenal", label: "Arsenal", href: "#arsenal", visible: true },
        { id: "projects", label: "Work", href: "#projects", visible: true },
        { id: "reel", label: "Lens", href: "#reel", visible: true },
        { id: "leadership", label: "Ethos", href: "#leadership", visible: true }
      ]
    },
    hero: {
      headline: "Engineering solutions through ==Vibe Coding==, shaped by cinematic craft.",
      subheadline: "==MARCO.== — Software engineering, documentary cinema, 2D motion design, and creative leadership built with quiet resolve and 24fps restraint.",
      bentoOrder: ["profile", "academia", "craft", "terminal"],
      profileLabel: "01 / What We Do",
      academiaLabel: "02 / Studio Standard",
      craftLabel: "03 / Craft & Direction",
      craftTitle: "Cinema, Motion & Core Leadership",
      craftDesc: "Video editing, photography, 2D motion graphics, and leading teams from concept to ship.",
      craftTools: ["Premiere Pro", "After Effects", "DaVinci", "Sony Alpha", "Illustrator"],
      buttons: [
        { id: "btn-work", label: "Selected Work", href: "#projects", variant: "accent", icon: "arrow", visible: true },
        { id: "btn-reel", label: "Visual Reel", href: "#reel", variant: "ghost", icon: "none", visible: true },
        { id: "btn-toolkit", label: "Toolkit", href: "#arsenal", variant: "ghost", icon: "none", visible: true }
      ]
    },
    footer: {
      eyebrow: "06 / Contact",
      heading: "Have a project, film, or problem worth solving==?==",
      subheading: "Open for software builds, video direction, motion design, and student collaborations.",
      buttons: [
        { id: "btn-email", label: "Send Email", action: "mailto", href: "", variant: "accent", visible: true },
        { id: "btn-copy", label: "", action: "copy", href: "", variant: "outline", visible: true }
      ]
    },
    pages: [defaultBrandPage]
  }
};
