import type { BlogPost } from "../types";

export const boxode30Post: BlogPost = {
  slug: "introducing-boxode-open-source-division",
  title: "Introducing Boxode 3.0: An Independent Open-Source Division",
  excerpt:
    "How Boxode evolved from a personal design experiment into a unified open-source home for DuneUI, DuneUI Icons, ClearCut Studio, and Looma One—and how you can use and contribute to the ecosystem.",
  category: "Announcement",
  date: "2026-11-23",
  readTime: "7 min read",
  author: { name: "Fabian Hermar", role: "Founder, Boxode" },
  aura: "cyan",
  featured: true,
  repoUrl: "https://github.com/Boxode",
  issuesUrl: "https://github.com/Boxode",
  liveUrl: "https://boxode.org",
  tldr: [
    "Boxode is no longer a software agency mockup—it is now our dedicated open-source software division, modeled after independent collectives like VoidZero.",
    "Four core projects orbit the Boxode standard: DuneUI, DuneUI Icons, ClearCut Studio (with integrated BYOK AI), and Looma One.",
    "Every repository follows an 80/20 engineering standard: strict TypeScript, zero unnecessary runtime lock-in, local-first privacy, and adaptive hardware performance.",
  ],
  sections: [
    {
      id: "why-we-pivoted",
      heading: "Why Boxode Changed Direction",
      paragraphs: [
        "When Boxode first existed on the web, it was never intended to operate as a traditional client-services agency. It was a visual playground—a place to explore deep-space interfaces, typography, and modern frontend craft. Over the past year, however, our actual day-to-day work shifted decisively toward building reusable open-source developer tools and local-first applications.",
        "Keeping those tools scattered across isolated repositories made it harder for developers to understand how they fit together. Inspired by how Evan You's VoidZero brings Vite, Vitest, Rolldown, and Oxc under one coherent architectural umbrella without turning them into a rigid monolith, we redesigned Boxode from the ground up as our permanent open-source division.",
      ],
    },
    {
      id: "the-constellation",
      heading: "What Lives Inside the Boxode Constellation",
      paragraphs: [
        "Each project under Boxode solves a concrete workflow bottleneck we hit repeatedly in production. Rather than chasing hype cycles, we focus on durable fundamentals: clean markup, local computation, and software that respects your hardware.",
      ],
      bullets: [
        {
          lead: "DuneUI (duneui.dev)",
          detail:
            "600+ architectural UI components across 60 categories built natively for Tailwind CSS v4. Zero runtime JavaScript lock-in—copy any primitive and own the code completely.",
        },
        {
          lead: "DuneUI Icons (duneui.dev/icons)",
          detail:
            "606 sculpted geometric SVG glyphs across 16 categories and 3 visual styles (1,818 standalone SVG files), optically balanced on a strict 24×24 grid.",
        },
        {
          lead: "ClearCut Studio (studio.fabianh.me)",
          detail:
            "A 100% local, privacy-first web & PWA image editor powered by WebAssembly and on-device ONNX inference, integrating our Bring-Your-Own-Key (BYOK) multi-provider AI studio with zero cloud file uploads.",
        },
        {
          lead: "Looma One (looma.one)",
          detail:
            "An offline-first cross-platform productivity suite pairing a native Rust + Tauri v2 backend with a custom React canvas engine for Docs, Sheets, and Slides.",
        },
      ],
    },
    {
      id: "engineering-standard",
      heading: "The 80/20 Engineering & Design Standard",
      paragraphs: [
        "Unifying independent projects under one brand only works if it improves developer experience. Boxode enforces an 80/20 standard: 80% shared engineering rigor—strict TypeScript, zero-telemetry privacy, automated dependency security audits, and adaptive performance tiers—paired with 20% distinct visual identity tailored to each tool's domain.",
        "For example, boxode.org itself detects your hardware tier at runtime (CPU cores, RAM, hardware WebGL support, and live FPS) and automatically scales down 3D shaders, GPU blurs, and frame rates on low-resource laptops so the site remains responsive everywhere.",
      ],
      callout: {
        variant: "note",
        title: "Zero Vendor Lock-In Guarantee",
        body: "Using DuneUI does not require installing a Boxode framework. Running ClearCut Studio does not require creating an account. Every project stands cleanly on its own.",
      },
    },
    {
      id: "how-to-start",
      heading: "How to Start Using Boxode Projects Today",
      paragraphs: [
        "You can inspect all active repositories directly from the GitHub CLI or clone individual projects depending on what you are building. Our planned @boxode/cli (currently on our roadmap) will further streamline adding primitives and icons from a single command.",
      ],
      codeTitle: "terminal — inspect & clone",
      code: `# List active Boxode repositories\ngh repo list Boxode --limit 10\n\n# Clone DuneUI or ClearCut Studio locally\ngit clone https://github.com/FabianHermar/DuneUI.git\ngit clone https://github.com/FabianHermar/clearcut-studio.git`,
    },
    {
      id: "reporting-and-contributing",
      heading: "Reporting Bugs, Proposing RFCs & Contributing",
      paragraphs: [
        "Every Boxode repository is developed in the open. If you encounter a layout glitch, a broken TypeScript type, a browser compatibility issue, or an accessibility regression, please open an issue on the corresponding GitHub repository with a minimal reproduction, your OS/browser version, and expected behavior.",
        "For security-sensitive discoveries (such as XSS, dependency vulnerabilities, or credential handling issues), please avoid public issues and follow our private disclosure process on /security so we can patch and coordinate a release responsibly.",
      ],
    },
  ],
};
