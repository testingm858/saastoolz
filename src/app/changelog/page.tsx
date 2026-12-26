import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Changelog — What's New on SaaSToolz",
  description: "See what's new on SaaSToolz: recently added free online tools, upgrades to existing tools and site improvements, updated whenever we ship.",
  alternates: { canonical: "/changelog" },
  openGraph: { type: "website", title: "Changelog | SaaSToolz", description: "See what's new on SaaSToolz: recently added free online tools, upgrades to existing tools and site improvements, updated whenever we ship.", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

const ENTRIES = [
  {
    date: "2026-12-26",
    title: "Accuracy pass",
    items: [
      "Corrected pages that said a tool ran in your browser when it processes input on our servers, including the Privacy Policy and the Developer Tools page.",
      "Added guides to the Calculators, Writing, Design and Audio category pages.",
    ],
  },
  {
    date: "2026-12-20",
    title: "Fuller tool pages",
    items: [
      "Every tool page now shows its full how-to content.",
      "Added bookmark and share buttons, and links between the color tools.",
    ],
  },
  {
    date: "2026-12-08",
    title: "Longer guides",
    items: ["Expanded the written guides on many tool pages with examples of when to use each tool."],
  },
  {
    date: "2026-12-03",
    title: "Calculator and PDF hubs",
    items: [
      "New overview pages for calculators and PDF tools.",
      "Added worked examples and answers to common questions on the most used tools.",
    ],
  },
  {
    date: "2026-10-04",
    title: "Bigger uploads and better compression",
    items: [
      "Upload limits now depend on your account: 20MB signed out, 30MB with a free account.",
      "Compress PDF and Compress Image reduce size without damaging quality.",
    ],
  },
  {
    date: "2026-09-15",
    title: "New calculators",
    items: ["Added the Zakat Calculator and the Unit Converter."],
  },
  {
    date: "2026-07-15",
    title: "Launch",
    items: [
      "Free PDF, image, audio, developer, SEO, writing, calculator and design tools.",
      "Searchable tool directory at /tools.",
      "Google sign-in.",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-10">Changelog</h1>

      <div className="space-y-10">
        {ENTRIES.map((entry) => (
          <div key={entry.date} className="border-l-2 border-violet-200 pl-6">
            <p className="text-xs text-gray-400 font-medium mb-1">{entry.date}</p>
            <h2 className="text-lg font-bold text-gray-900 mb-3">{entry.title}</h2>
            <ul className="space-y-1.5">
              {entry.items.map((item) => (
                <li key={item} className="text-sm text-gray-600 flex gap-2">
                  <span className="text-violet-400">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
