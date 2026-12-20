"use client";

// HEX → RGB/HSL entirely in the browser: the page says nothing is sent to a server.

import { useState } from "react";
import { hexToRgb, rgbToHsl } from "@/tools/design/color-tools";

export default function HexToRgbClient() {
  const [input, setInput] = useState("#7c3aed");
  const [copied, setCopied] = useState("");
  const rgb = hexToRgb(input.trim());
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;
  const full = rgb ? "#" + [rgb.r, rgb.g, rgb.b].map((v) => v.toString(16).padStart(2, "0")).join("") : null;
  const values = rgb && hsl
    ? [
        { label: "RGB", value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
        { label: "HSL", value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
      ]
    : [];

  async function copy(value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(value);
    setTimeout(() => setCopied(""), 2000);
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
      <label htmlFor="hex-input" className="block text-sm font-medium text-gray-600">HEX color code</label>
      <div className="flex items-center gap-3">
        <input
          type="color" value={full ?? "#000000"} onChange={(e) => setInput(e.target.value)}
          aria-label="Pick a color" className="w-12 h-11 border border-gray-200 rounded-lg cursor-pointer"
        />
        <input
          id="hex-input" type="text" value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false}
          className="flex-1 min-w-0 font-mono text-sm border border-gray-200 rounded-lg px-3 py-3 focus:outline-none focus:border-violet-400"
        />
      </div>
      {values.map(({ label, value }) => (
        <div key={label} className="flex items-center justify-between gap-3 bg-gray-50 rounded-lg px-3 py-2">
          <span className="text-xs font-semibold text-gray-400">{label}</span>
          <code className="flex-1 text-sm text-gray-800">{value}</code>
          <button onClick={() => copy(value)} className="text-sm text-violet-600 hover:underline">
            {copied === value ? "Copied" : "Copy"}
          </button>
        </div>
      ))}
      {!rgb && <p className="text-sm text-red-600">Enter a 3- or 6-digit HEX code, like #7af or #7c3aed.</p>}
    </div>
  );
}
