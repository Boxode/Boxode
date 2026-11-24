import type { LegalHighlight, LegalSection } from "@/components/ui/LegalLedger";

export const PRIVACY_HIGHLIGHTS: LegalHighlight[] = [
  {
    label: "TRACKING & ADS",
    value: "Zero Cookies",
    detail: "No ad pixels, no cross-site fingerprinting, and no behavioral analytics scripts.",
  },
  {
    label: "FILE PROCESSING",
    value: "100% On-Device",
    detail: "ClearCut Studio (WASM) and Looma One (Rust/Tauri) process your files strictly locally.",
  },
  {
    label: "BYOK CREDENTIALS",
    value: "Local Storage Only",
    detail: "Optional AI provider API keys never touch a Boxode backend or proxy server.",
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "scope-and-philosophy",
    number: "01",
    title: "Scope & Local-First Privacy Philosophy",
    paragraphs: [
      "This Privacy Policy explains how Boxode Open-Source Division (\"Boxode\", \"we\", \"our\") handles information across boxode.org and the open-source applications and libraries published under our organization, including DuneUI (duneui.dev), DuneUI Icons, ClearCut Studio (studio.fabianh.me), and Looma One (looma.one).",
      "We treat privacy as an architectural engineering constraint rather than a compliance checkbox. Where possible, we eliminate centralized data collection altogether by executing workloads directly on your device.",
    ],
  },
  {
    id: "data-inventory-matrix",
    number: "02",
    title: "Transparent Data Processing Matrix",
    paragraphs: [
      "The table below summarizes exactly what data is—and is not—processed across each Boxode surface:",
    ],
    table: {
      headers: ["Surface", "Data Processed", "Storage Location", "Third-Party Sharing"],
      rows: [
        [
          "boxode.org",
          "None (no accounts, forms, or tracking cookies)",
          "Static edge delivery; ephemeral host logs only",
          "Never sold or shared",
        ],
        [
          "DuneUI & Icons",
          "None (static documentation & copyable code)",
          "Client browser cache only",
          "None",
        ],
        [
          "ClearCut Studio",
          "User images & alpha masks (WASM/ONNX)",
          "100% in-browser RAM / local cache",
          "0 bytes uploaded to Boxode",
        ],
        [
          "ClearCut BYOK AI",
          "User-supplied API keys & prompts",
          "Browser LocalStorage / IndexedDB only",
          "Sent directly to your chosen AI provider",
        ],
        [
          "Looma One",
          "Documents, spreadsheets, slides",
          "Local filesystem (offline-first Rust core)",
          "None (unless user explicitly exports)",
        ],
      ],
    },
  },
  {
    id: "infrastructure-and-logs",
    number: "03",
    title: "Hosting Infrastructure & Ephemeral Network Logs",
    paragraphs: [
      "When you visit boxode.org or studio.fabianh.me, our edge hosting provider automatically processes standard HTTP request metadata—such as your IP address, TLS handshake parameters, requested URL, and user-agent string—strictly to route responses, mitigate DDoS attacks, and maintain service availability.",
      "Boxode does not combine hosting logs with personal profiles, does not run session-replay scripts, and does not sell or monetize traffic metadata.",
    ],
  },
  {
    id: "byok-and-third-party-apis",
    number: "04",
    title: "Bring-Your-Own-Key (BYOK) & Third-Party Providers",
    paragraphs: [
      "Inside ClearCut Studio, you may optionally enter your own API credentials to generate or edit imagery through external AI providers (such as OpenAI, Google Gemini, Black Forest Labs FLUX, Replicate, or Stability AI).",
    ],
    bullets: [
      {
        lead: "Zero Server-Side Custody",
        detail:
          "Boxode never logs, inspects, or persists your API keys on any remote server. Credentials remain exclusively inside your browser's local storage.",
      },
      {
        lead: "Direct Provider Terms",
        detail:
          "Prompts and assets you intentionally transmit to an external AI provider are governed by that provider's own privacy policy and data retention controls.",
      },
      {
        lead: "Instant Revocation",
        detail:
          "You can clear stored keys from ClearCut Studio or your browser storage at any time in a single action.",
      },
    ],
  },
  {
    id: "open-source-platforms",
    number: "05",
    title: "Public Open-Source Contributions & External Links",
    paragraphs: [
      "Our websites link to external platforms including GitHub (github.com/Boxode) and X (x.com/BoxodeHQ). When you open a GitHub issue, submit a pull request, or participate in an RFC discussion, your GitHub username, commit metadata (including email configured in git), and comments become part of the public open-source record.",
    ],
    callout: {
      title: "Contributor Privacy Tip",
      body: "If you prefer not to expose your personal email address in public Git commit logs, enable GitHub's noreply email address in your GitHub settings before submitting pull requests.",
    },
  },
  {
    id: "your-rights-and-updates",
    number: "06",
    title: "Your Rights, Children's Privacy & Policy Revisions",
    paragraphs: [
      "Because Boxode does not maintain user accounts or personal databases on boxode.org, there is no stored profile to request, export, or delete. Regardless of jurisdiction (including GDPR in the EEA/UK, CCPA/CPRA in California, and LFPDPPP in Mexico), you retain full control over any local browser storage used by our web apps.",
      "Our services are general-audience developer tools not directed at children under 13. Material changes to this policy will be reflected in the revision date above and tracked transparently in our public repository commit history.",
    ],
  },
];
