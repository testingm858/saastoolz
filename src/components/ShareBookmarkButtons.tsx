"use client";

import { useState } from "react";
import { Bookmark, Share2 } from "lucide-react";
import { toggleBookmark, useBookmarks } from "@/lib/bookmarks";
import { cn } from "@/lib/utils";

const BUTTON = "flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full border transition-colors";
const IDLE = "bg-white border-gray-200 text-gray-500 hover:border-violet-200 hover:text-violet-600";

export default function ShareBookmarkButtons({ toolId, toolName, url }: { toolId: string; toolName: string; url: string }) {
  const saved = useBookmarks().includes(toolId);
  const [shareLabel, setShareLabel] = useState("Share");

  async function share() {
    if (navigator.share) {
      // Rejects when the visitor closes the share sheet — nothing to do then.
      await navigator.share({ title: toolName, url }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareLabel("Link copied");
    } catch {
      setShareLabel("Copy failed");
    }
    setTimeout(() => setShareLabel("Share"), 2000);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => toggleBookmark(toolId)}
        aria-pressed={saved}
        title={saved ? "Remove from your saved tools" : "Save to your tools on the All Tools page"}
        className={cn(BUTTON, saved ? "bg-violet-50 border-violet-200 text-violet-700" : IDLE)}
      >
        <Bookmark className={cn("w-4 h-4", saved && "fill-violet-600")} />
        {saved ? "Bookmarked" : "Bookmark"}
      </button>
      <button type="button" onClick={share} className={cn(BUTTON, IDLE)}>
        <Share2 className="w-4 h-4" />
        <span aria-live="polite">{shareLabel}</span>
      </button>
    </>
  );
}
