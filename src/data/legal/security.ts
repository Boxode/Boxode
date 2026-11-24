import type { LegalHighlight, LegalSection } from "@/components/ui/LegalLedger";

export const SECURITY_HIGHLIGHTS: LegalHighlight[] = [
  {
    label: "DISCLOSURE CHANNEL",
    value: "Private Advisories",
    detail: "Report vulnerabilities privately via GitHub Security Advisories—never in public issues.",
  },
  {
    label: "RESPONSE TARGET",
    value: "< 48 Hours",
    detail: "Initial maintainer triage and acknowledgement within 48 hours of a valid report.",
  },
  {
    label: "PROD DEPENDENCIES",
    value: "0 Known CVEs",
    detail: "Continuous pnpm audit checks, minimal runtime surface, and hardened HTTP headers.",
  },
];

export const SECURITY_SECTIONS: LegalSection[] = [
  {
    id: "responsible-disclosure",
    number: "01",
    title: "Responsible Vulnerability Disclosure",
    paragraphs: [
      "Security researchers and community members play a critical role in keeping open-source infrastructure safe. If you discover a security vulnerability in boxode.org, DuneUI, ClearCut Studio, or Looma One, please report it privately rather than opening a public GitHub issue or posting exploit details on social media.",
      "To submit a private report, navigate to the affected repository under github.com/Boxode (or github.com/FabianHermar), open the **Security** tab, and click **Report a vulnerability** to initiate a private GitHub Security Advisory.",
    ],
    bullets: [
      {
        lead: "What to Include",
        detail:
          "Affected repository and version/commit hash, clear step-by-step reproduction instructions, a minimal proof-of-concept (PoC), and your assessment of potential impact.",
      },
      {
        lead: "Safe Harbor",
        detail:
          "We will not pursue legal action against researchers who conduct good-faith testing within scope, avoid accessing or destroying other users' data, and give us reasonable time to patch before public disclosure.",
      },
    ],
  },
  {
    id: "response-sla-table",
    number: "02",
    title: "Severity Triage & Response Targets",
    paragraphs: [
      "We prioritize verified reports based on real-world exploitability and user impact according to the following target timeline:",
    ],
    table: {
      headers: ["Severity", "Examples", "Initial Acknowledgement", "Target Patch Window"],
      rows: [
        [
          "Critical",
          "Remote code execution, BYOK key exfiltration, supply-chain compromise",
          "Within 24 hours",
          "24 – 72 hours",
        ],
        [
          "High",
          "Stored/Reflected XSS, CSP bypass, WASM sandbox escape",
          "Within 48 hours",
          "3 – 7 days",
        ],
        [
          "Medium",
          "Clickjacking, insecure redirect, denial-of-service in parser",
          "Within 72 hours",
          "7 – 14 days",
        ],
        [
          "Low",
          "Minor header hardening, non-exploitable info disclosure",
          "Within 5 business days",
          "Next scheduled release",
        ],
      ],
    },
  },
  {
    id: "security-architecture",
    number: "03",
    title: "Defense-in-Depth Architecture Across Boxode",
    paragraphs: [
      "Our engineering standard minimizes attack surface before code ever reaches production:",
    ],
    bullets: [
      {
        lead: "Hardened HTTP Security Headers",
        detail:
          "boxode.org ships with `Strict-Transport-Security` (2-year HSTS preload), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, restricted `Permissions-Policy`, and `X-Powered-By` stripped.",
      },
      {
        lead: "Supply-Chain Hygiene",
        detail:
          "We enforce strict `pnpm` lockfile integrity, prune unused dependencies regularly, and run `pnpm audit --prod` to maintain zero known production vulnerabilities.",
      },
      {
        lead: "Local-First Isolation",
        detail:
          "ClearCut Studio (studio.fabianh.me) and Looma One execute locally inside WebAssembly and Rust/Tauri v2 sandboxes—eliminating centralized user-file buckets and cloud credential databases.",
      },
    ],
  },
  {
    id: "out-of-scope",
    number: "04",
    title: "Out-of-Scope Findings",
    paragraphs: [
      "To help researchers focus on meaningful vulnerabilities, the following are generally considered out of scope unless paired with a demonstrable exploit chain: automated scanner noise without proof of impact, rate-limiting on static public pages, self-XSS requiring the user to paste code into DevTools, and vulnerabilities in third-party external platforms (such as GitHub or external AI providers).",
    ],
    callout: {
      title: "Coordinated Credit",
      body: "With your permission, we publicly credit security researchers in our GitHub Security Advisory and release changelog once a fix has shipped.",
    },
  },
];
