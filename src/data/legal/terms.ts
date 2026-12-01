import type { LegalHighlight, LegalSection } from "@/components/ui/LegalLedger";

export const TERMS_HIGHLIGHTS: LegalHighlight[] = [
  {
    label: "PERMISSIVE CODE",
    value: "MIT / Open Core",
    detail: "Use, modify, fork, and ship Boxode primitives in personal and commercial software.",
  },
  {
    label: "OWNERSHIP",
    value: "Zero Lock-In",
    detail: "Code copied from DuneUI or DuneUI Icons belongs directly inside your own codebase.",
  },
  {
    label: "BRAND INTEGRITY",
    value: "Clear Trademarks",
    detail: "Open source grants code freedoms while protecting the Boxode name and isometric emblem.",
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "acceptance-of-terms",
    number: "01",
    title: "Acceptance & Scope of These Terms",
    paragraphs: [
      "By accessing boxode.org, downloading assets from our Branding kit, or using our open-source repositories, you agree to these Terms & Open-Source Licensing guidelines. These terms govern our public website and clarify how software licenses and trademarks interact across the Boxode ecosystem.",
    ],
  },
  {
    id: "repository-license-matrix",
    number: "02",
    title: "Open-Source License Matrix",
    paragraphs: [
      "Each Boxode project is licensed individually in its own repository. In the event of any conflict between this summary and a repository's `LICENSE` file, the repository's `LICENSE` file governs:",
    ],
    table: {
      headers: ["Project", "Primary License", "Commercial Use", "Attribution Required"],
      rows: [
        ["DuneUI", "MIT License", "Permitted (Unlimited)", "Retain MIT copyright notice in copies"],
        ["DuneUI Icons", "MIT License", "Permitted (Unlimited)", "Retain MIT copyright notice in repo forks"],
        ["ClearCut Studio", "MIT License", "Permitted (Unlimited)", "Retain MIT copyright notice in forks"],
        [
          "Looma One",
          "Open Core (MIT Core + Commercial Modules)",
          "MIT core unlimited; team sync & enterprise source-available",
          "Per repository LICENSE",
        ],
        ["boxode.org", "MIT (Code) / Reserved (Brand)", "Code reusable under MIT", "Boxode trademarks reserved"],
      ],
    },
  },
  {
    id: "brand-and-trademarks",
    number: "03",
    title: "Trademarks, Wordmark & Brand Guidelines",
    paragraphs: [
      "Open-source licenses grant broad rights to the source code, but do not transfer trademark rights. The \"Boxode\" name, wordmark, and geometric isometric cube mark remain protected brand identifiers of the Boxode Open-Source Division.",
    ],
    bullets: [
      {
        lead: "Permitted Nominative Use",
        detail:
          "You may use the Boxode name and official SVGs from /branding to link to our repositories, credit DuneUI or ClearCut Studio in blog posts, talks, or README badges, and accurately describe compatibility.",
      },
      {
        lead: "Prohibited Misrepresentation",
        detail:
          "You may not publish a modified fork under the exact Boxode brand name in a way that implies official endorsement, nor use our logo on unrelated commercial services without written consent.",
      },
    ],
  },
  {
    id: "contributions-and-inbound-licensing",
    number: "04",
    title: "Inbound Contributions (DCO / Outbound = Inbound)",
    paragraphs: [
      "Unless explicitly stated otherwise, any pull request, patch, icon, or documentation improvement you submit to a Boxode repository is contributed under the same license as the target repository (inbound = outbound). You represent that you have the legal right to submit the contribution and that it does not infringe third-party intellectual property.",
    ],
  },
  {
    id: "disclaimer-and-liability",
    number: "05",
    title: "Disclaimer of Warranties & Limitation of Liability",
    paragraphs: [
      "All software, UI primitives, WebAssembly pipelines, and documentation provided by Boxode are offered strictly \"AS IS\", without warranty of any kind—express or implied—including merchantability, fitness for a particular purpose, and non-infringement.",
      "To the maximum extent permitted by applicable law, Boxode and its contributors shall not be liable for any direct, indirect, incidental, special, or consequential damages (including loss of data, downtime, or third-party AI API charges incurred via BYOK keys) arising from the use of our software or websites.",
    ],
    callout: {
      title: "BYOK Billing Responsibility",
      body: "When using external AI API keys inside ClearCut Studio, all API usage fees, rate limits, and quota billing are solely between you and your chosen AI provider.",
    },
  },
  {
    id: "community-code-of-conduct",
    number: "06",
    title: "Community Code of Conduct",
    paragraphs: [
      "We are committed to maintaining a welcoming, focused, and respectful technical community across GitHub Issues, Pull Requests, and Discussions. Harassment, personal attacks, spam, or bad-faith disruption will result in moderation or removal from Boxode community spaces.",
    ],
  },
];
