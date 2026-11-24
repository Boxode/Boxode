import type { BlogPost } from "../types";

export const clearcutWasmPost: BlogPost = {
  slug: "local-first-wasm-and-byok-ai-in-clearcut",
  title: "Local-First WASM & BYOK AI: Zero Cloud Egress in ClearCut Studio",
  excerpt:
    "Inside the architecture of ClearCut Studio: how WebAssembly, on-device ONNX inference, and an integrated Bring-Your-Own-Key multi-provider AI engine deliver pro image editing with total privacy.",
  category: "Architecture",
  date: "2026-09-29",
  readTime: "9 min read",
  author: { name: "Fabian Hermar", role: "Founder, Boxode" },
  aura: "emerald",
  repoUrl: "https://github.com/FabianHermar/clearcut-studio",
  issuesUrl: "https://github.com/FabianHermar/clearcut-studio/issues",
  liveUrl: "https://studio.fabianh.me",
  tldr: [
    "ClearCut Studio runs live in your browser at studio.fabianh.me (and as an installable offline-capable PWA)—no account or local setup required.",
    "Background removal and image editing execute 100% on-device via WebAssembly and local ONNX inference—zero files are ever uploaded to a server.",
    "Our BYOK multi-provider AI image studio is integrated directly into ClearCut Studio, with API keys stored strictly in local browser storage.",
  ],
  sections: [
    {
      id: "why-local-first-matters",
      heading: "Why Your Images Shouldn't Touch a Remote Server",
      paragraphs: [
        "Open almost any modern web-based background remover or image editor and watch the Network tab: the moment you drop a photo, your browser uploads a multi-megabyte file to a third-party bucket, waits in a server queue, and often paywalls the full-resolution export behind a monthly subscription.",
        "Modern laptops and desktops already have fast multi-core CPUs, WebAssembly SIMD, and hardware-accelerated canvases. ClearCut Studio was built on a simple manifesto: keep 100% of local editing on the user's device—zero cloud servers, zero watermarks, and zero hidden telemetry.",
      ],
    },
    {
      id: "wasm-pipeline-architecture",
      heading: "How the WebAssembly + ONNX Pipeline Works",
      paragraphs: [
        "When you load an image into ClearCut Studio, the entire processing loop happens inside an isolated browser sandbox:",
      ],
      bullets: [
        {
          lead: "1. On-Device Model Caching",
          detail:
            "On first run, the quantized segmentation model is fetched once and cached locally in the browser so subsequent sessions boot instantly—even offline.",
        },
        {
          lead: "2. WebAssembly Execution",
          detail:
            "Image preprocessing, alpha-matte refinement, and tensor inference run through WASM threads so the main UI thread stays responsive at 60fps.",
        },
        {
          lead: "3. Hardware Canvas Compositing",
          detail:
            "Cutouts, filters, and high-resolution PNG/WebP exports are composited directly on local `<canvas>` buffers with zero network egress.",
        },
      ],
    },
    {
      id: "integrated-byok-ai",
      heading: "Integrating BYOK Multi-Provider AI Directly Inside ClearCut",
      paragraphs: [
        "Originally we prototyped a separate BYOK AI generation studio (internally tested as Lumen Studio), but quickly realized creators don't want to bounce between two disconnected apps just to generate an asset and refine its alpha mask.",
        "By embedding our `ImageProviderAdapter` architecture directly inside ClearCut Studio, users can connect their own API keys for OpenAI (`gpt-image-1`), Google Gemini Imagen, FLUX 1.1, Replicate, or Stability AI—and immediately edit, mask, and export generated assets locally.",
      ],
      callout: {
        variant: "security",
        title: "Local-Only Credential Isolation",
        body: "ClearCut Studio never transmits or stores your BYOK API keys on a Boxode backend. Keys remain strictly in your browser's local storage and can be wiped in one click.",
      },
    },
    {
      id: "how-to-use-clearcut",
      heading: "How to Use ClearCut Studio (Web App, PWA & Contributing)",
      paragraphs: [
        "You don't need to clone a repository or install anything to use ClearCut Studio—just open studio.fabianh.me in any modern browser, drop an image, and start editing immediately with zero sign-up.",
        "If you want a dedicated desktop or mobile app experience with offline access, you can also install ClearCut Studio as a Progressive Web App (PWA) directly from your browser's address bar. For open-source contributors who want to inspect the source or submit pull requests, the repository runs locally with pnpm:",
      ],
      codeTitle: "terminal — optional local setup for contributors",
      code: `git clone https://github.com/FabianHermar/clearcut-studio.git\ncd clearcut-studio\npnpm install\npnpm dev`,
    },
    {
      id: "troubleshooting-and-issues",
      heading: "Troubleshooting WASM Performance & Reporting Bugs",
      paragraphs: [
        "Because ClearCut Studio runs heavy image math locally, very large images (e.g., 8K RAW exports) on low-memory devices can trigger WebAssembly memory pressure. If you encounter an out-of-memory crash, a distorted alpha edge, or a provider adapter error, please report it on GitHub.",
        "Include your browser version, approximate image resolution, whether WebGL/WASM SIMD is enabled, and any console error output. If you find a security issue involving BYOK key handling, report it privately via our /security policy.",
      ],
    },
  ],
};
