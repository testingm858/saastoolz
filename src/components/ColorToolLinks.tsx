// Cross-links between the color tools.

import Link from "next/link";

const LINKS = [
  { id: "color-picker", label: "Pick a color from an image" },
  { id: "hex-to-rgb", label: "Convert HEX to RGB" },
  { id: "rgb-to-hex", label: "Convert RGB to HEX" },
  { id: "color-palette", label: "Generate matching shades" },
  { id: "gradient-generator", label: "Create a CSS gradient" },
];

export default function ColorToolLinks({ current }: { current?: string }) {
  return (
    <nav aria-label="More color tools" className="mt-8">
      <h2 className="text-lg font-bold text-gray-900 mb-3">More color tools</h2>
      <ul className="flex flex-wrap gap-2">
        {LINKS.filter((l) => l.id !== current).map((l) => (
          <li key={l.id}>
            <Link href={`/tools/${l.id}`} className="inline-block text-sm text-violet-600 border border-gray-200 rounded-lg px-3 py-2 hover:border-violet-300">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
