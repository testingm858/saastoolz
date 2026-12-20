// ─── Long-form supporting content for tool pages ──────────────────────────────
//
// Hand-authored, tool-specific content — what the underlying concept is, when
// you actually need it, and the practical/technical context around it — so a
// tool page gives Google (and readers) more than "enter details → click
// button → download." Rendered via <ToolGuideContent> in
// src/app/tools/[toolId]/page.tsx for whichever tool has an entry here.
// The first 12 entries (the highest-traffic tool per category) get the full
// 5–6 section treatment matching their OVERRIDES in toolSeo.ts; the rest get
// a more concise but still genuinely tool-specific 2–3 section guide.

export type GuideListItem = string; // may contain "**bold**" spans

export interface GuideSection {
  title: string;
  paragraphs?: string[];
  list?: { ordered?: boolean; items: GuideListItem[] };
  table?: { headers: string[]; rows: string[][] };
}

export interface ToolGuide {
  heading: string;
  sections: GuideSection[];
}

export const TOOL_GUIDES: Partial<Record<string, ToolGuide>> = {
  "pdf-merge": {
    heading: "Everything you need to know about merging PDFs",
    sections: [
      {
        title: "What does merging a PDF actually do?",
        paragraphs: [
          "Merging combines two or more separate PDF files into a single document, in the page order you choose. Nothing about the content changes — pages are copied byte-for-byte into the new file, so text, images, and formatting stay exactly as they were in the originals.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Compiling an application** — a cover letter, resume, and references arrive as three separate PDFs but need to go out as one.",
            "**Combining scanned pages** — a multi-page contract scanned as individual page files needs to become one document.",
            "**Assembling a report** — sections written by different people, each exported to PDF separately, need to become a single deliverable.",
          ],
        },
      },
      {
        title: "Merging vs. other PDF chores",
        table: {
          headers: ["Task", "What it does"],
          rows: [
            ["Merge", "Combines multiple files into one"],
            ["Split", "Breaks one file into multiple"],
            ["Organize", "Reorders pages within one file, without adding or removing any"],
          ],
        },
      },
      {
        title: "Getting the order right",
        paragraphs: [
          "The output follows exactly the order you arrange the files in before merging — there's no automatic sorting by filename or date. If you're combining scans of a physical document, double-check the page order (and orientation) before merging rather than after, since fixing it afterward means either re-merging or reaching for the Organize tool.",
        ],
      },
      {
        title: "After merging: keep an eye on file size",
        paragraphs: [
          "Combining several PDFs adds their file sizes together, so a merge of five already-large scanned documents can end up too big to email even though none of the originals were individually. If that happens, run the result through Compress PDF afterward — merge first, then compress, so you're only compressing once instead of five separate times.",
        ],
      },
      {
        title: "A worked example: assembling a job application",
        paragraphs: [
          "Say you're applying for a job and have three separate files: a 3-page cover letter, a 2-page CV, and a 1-page references sheet. Upload all three, drag them into the order cover letter → CV → references, and merge — the output is a single 6-page PDF in exactly that order, ready to attach to one email or upload to one application form instead of three.",
          "The same pattern applies to any multi-document submission: a grant application with a form, supporting letter, and budget sheet; a set of scanned receipts for an expense claim; or a contract plus its signed appendices. Whatever the source files, the rule is the same — the final page order matches the order you arranged the thumbnails in before clicking merge.",
        ],
      },
      {
        title: "File size and limits",
        list: {
          items: [
            "**Upload limit:** up to 20 MB per file without signing in (higher limits apply for signed-in and paid accounts).",
            "**How many files:** no cap on the number of PDFs you merge in one pass — very large batches just take a few seconds longer.",
            "**Resulting size:** the merged file's size is roughly the sum of the originals, since content is copied in rather than re-compressed. If the result is too large to email, run it through Compress PDF afterward.",
          ],
        },
      },
      {
        title: "Merging a PDF on iPhone or Android",
        paragraphs: [
          "There's no app to install — the tool works the same way in your phone's browser (Safari on iPhone, Chrome on Android) as it does on desktop.",
        ],
        list: {
          ordered: true,
          items: [
            "Open the Merge PDF page in your phone's browser.",
            "Tap the upload area and choose **Browse** (or **Files** on iPhone) to select your PDFs from storage, a cloud drive, or — on Android — \"Recent\" downloads.",
            "Drag the thumbnails into order with your finger, the same way you would with a mouse.",
            "Tap merge, then download or share the result directly to another app (Mail, WhatsApp, Drive) using your phone's share sheet.",
          ],
        },
      },
      {
        title: "Will bookmarks, links and form fields survive?",
        paragraphs: [
          "No, not reliably. Merging copies each page's visible content — text, images, layout — into the new file, but it does not carry over a source document's bookmarks (its outline/table-of-contents panel) or its fillable form fields as working form fields. If a source PDF has an interactive form, the fields may appear visually on the merged page but won't necessarily still function as fillable fields in the result.",
          "Links that point to a page within the same source document also aren't guaranteed to still resolve correctly once that document's pages are renumbered inside the merged file. If bookmarks, a table of contents, or working form fields matter for your use case, treat the merged output as a flattened, read-focused document rather than an interactive one — and check it after merging rather than assuming it carried over.",
        ],
      },
    ],
  },

  "pdf-compress": {
    heading: "Everything you need to know about compressing PDFs",
    sections: [
      {
        title: "What does \"compressing\" a PDF actually change?",
        paragraphs: [
          "A PDF's file size is almost always dominated by its embedded images, not its text — a page of plain text is a few kilobytes, but a single high-resolution scanned page can be several megabytes on its own. Compression works mainly by re-encoding those embedded images at a lower resolution or quality, which is why a scanned document typically shrinks far more than a text-only PDF exported from Word.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Email attachment limits** — most providers cap attachments around 20–25MB.",
            "**Application/portal upload limits** — government and HR portals often cap uploads at 5–10MB.",
            "**Storage and bandwidth** — smaller files download faster and take up less space when archived.",
          ],
        },
      },
      {
        title: "Choosing a compression level",
        table: {
          headers: ["Level", "Best for"],
          rows: [
            ["Lossless", "Documents where nothing visible may change: contracts, forms, anything going to print"],
            ["Recommended", "Most cases — strong size reduction with high visual quality"],
            ["Smallest", "When file size matters most (e.g. a hard 5MB upload cap): images are reduced further, text stays sharp"],
          ],
        },
      },
      {
        title: "What actually determines a PDF's size",
        list: {
          items: [
            "**Embedded images** — by far the biggest factor, especially scanned pages saved at high DPI.",
            "**Embedded fonts** — a document using many custom fonts carries their full font data.",
            "**Number of pages** — obviously scales file size, but far less than image resolution does.",
          ],
        },
      },
      {
        title: "Keeping files small from the start",
        paragraphs: [
          "If you're the one creating the original document (not just compressing someone else's), scanning at 150–200 DPI instead of 300+ for anything that isn't a photograph avoids the problem entirely — most scanning apps default higher than necessary for a document that's only going to be read on a screen.",
        ],
      },
      {
        title: "Compressing to a specific size target",
        paragraphs: [
          "Most portals state a hard cap rather than \"as small as possible,\" so pick the level by the number you're up against, not by habit.",
        ],
        list: {
          items: [
            "**Need under 5 MB** (a typical email attachment or portal cap): start with Recommended — it re-encodes embedded photos at JPEG quality 82 with a 3200px cap, which clears most email-size limits on an image-heavy document without a visible quality drop.",
            "**Need under 2 MB** (a strict upload cap): use Smallest — it drops to quality 65 with an 1800px cap, roughly 215 DPI on an A4 page, which is still legible for on-screen reading and ordinary printing but will look soft if you zoom in close.",
            "**Still over the limit after Smallest:** the file likely has very many pages or very large embedded photos rather than a compression-level problem — consider Split PDF to send it in parts, or review whether every page needs to be in full color.",
          ],
        },
      },
      {
        title: "Compressing a scanned document specifically",
        paragraphs: [
          "Scanned pages are the case compression helps the most, because the entire page is one large embedded image rather than mostly-lightweight text. A multi-page scan saved at a scanner's default 300 DPI setting routinely compresses by well over half at the Recommended level, and more again at Smallest, since the fine detail a flatbed scanner captures is far beyond what a screen or an ordinary office printer can actually render.",
          "The trade-off to watch for on a scanned document specifically: if the scan contains small, dense text (a contract's fine print, a receipt), check that text is still readable after compressing at Smallest before relying on it — Lossless is the safer choice for anything where every character matters and the file-size saving isn't the priority.",
        ],
      },
      {
        title: "When compression won't help",
        paragraphs: [
          "A PDF exported directly from Word, Google Docs, or a similar app, with no scanned pages or embedded photos, is usually already small — a few hundred kilobytes for dozens of pages of plain text — because text and vector content barely contribute to file size in the first place. Running it through Compress PDF typically won't shrink it much further, since there isn't a large image to re-encode. If a text-only PDF is unexpectedly large, the more likely cause is an embedded font set or a background image you may not realize is there, rather than something this tool's settings can fix.",
        ],
      },
    ],
  },

  "pdf-to-word": {
    heading: "Everything you need to know about converting PDF to Word",
    sections: [
      {
        title: "What does PDF to Word conversion do?",
        paragraphs: [
          "A PDF is designed to look identical everywhere — it's not built to be edited. Converting to Word (.docx) extracts the text, layout structure, tables and images from the PDF and rebuilds them as an editable document, so you can revise content instead of retyping it from scratch.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Updating an old document** you only have as a final PDF — a contract template, an old resume, a form.",
            "**Reusing content** from a PDF report into a new Word document without retyping it.",
            "**Collaborative editing** — a PDF can't be commented on and revised the way a Word doc can in Google Docs or Word's track changes.",
          ],
        },
      },
      {
        title: "What carries over well — and what doesn't",
        paragraphs: [
          "Straightforward documents — reports, letters, contracts, resumes with standard formatting — convert cleanly, with paragraphs, headings, and simple tables preserved. Complex layouts (multi-column magazine-style pages, heavy graphic design, overlapping text boxes) often need minor manual touch-up afterward, since Word's layout model isn't identical to a PDF's fixed positioning. This is a limitation of the two formats being fundamentally different, not something any converter fully solves.",
        ],
      },
      {
        title: "The one thing this tool doesn't do: read scanned text",
        paragraphs: [
          "PDF to Word extracts text that already exists as text in the PDF. If your PDF is a scanned image of a document — meaning you can't select or search its text in the first place — converting it to Word directly will produce a blank or image-only result. Run it through **PDF OCR** first to extract the actual text, and convert to Word after.",
        ],
      },
    ],
  },

  "pdf-ocr": {
    heading: "Everything you need to know about PDF OCR",
    sections: [
      {
        title: "What is OCR?",
        paragraphs: [
          "OCR (optical character recognition) analyzes the pixels of a scanned page and recognizes which shapes are which letters, turning a picture of text back into actual, selectable text. A scanned PDF — even one that looks completely normal on screen — is really just an image as far as your computer is concerned: you can't select it, search it with Ctrl+F, or copy a sentence out of it, until OCR has run on it.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Digitizing paper archives** — old contracts, receipts, or books that only exist as scans.",
            "**Making a scanned form searchable** — finding one clause in a 50-page scanned agreement without reading every page.",
            "**Preparing a scan for PDF to Word** — OCR has to run first, or there's no real text to convert.",
          ],
        },
      },
      {
        title: "How accurate is OCR, really?",
        paragraphs: [
          "Accuracy is very high on clean, well-lit scans of typed text in a supported language — often close to perfect. It drops noticeably on blurry or skewed scans, handwriting (which OCR generally can't read reliably at all), unusual fonts, and documents scanned at low resolution. Selecting the correct document language before running OCR matters more than most people expect — recognition is language-specific, and picking the wrong one will produce garbled results even on a perfectly clean scan.",
        ],
      },
      {
        title: "OCR vs. PDF to Word — a common mix-up",
        table: {
          headers: ["", "What it does"],
          rows: [
            ["PDF OCR", "Makes an existing scanned PDF's text selectable and searchable — output is still a PDF"],
            ["PDF to Word", "Converts a PDF (that already has real text) into an editable .docx file"],
          ],
        },
      },
      {
        title: "Getting the best results",
        list: {
          items: [
            "Scan at a reasonable resolution (200–300 DPI) — too low loses detail OCR needs, too high just adds file size without helping accuracy.",
            "Straighten skewed scans before running OCR where possible — a tilted page reduces recognition accuracy.",
            "Select the correct language — this is the single most common cause of poor OCR results on an otherwise clean scan.",
          ],
        },
      },
    ],
  },

  "image-compress": {
    heading: "Everything you need to know about compressing images",
    sections: [
      {
        title: "What does image compression actually do?",
        paragraphs: [
          "Compression reduces a photo's file size by simplifying the pixel data it's stored with — either by discarding detail the human eye barely notices (lossy compression, used by JPG and most web-optimized formats) or by re-encoding the data more efficiently with no quality loss at all (lossless, used by PNG). For photographs specifically, a well-tuned lossy compression can cut file size 50–80% with no visible difference at normal viewing sizes.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Website performance** — large uncompressed images are one of the most common causes of a slow-loading page.",
            "**Email attachments** — a handful of full-resolution phone photos can easily exceed attachment limits.",
            "**Storage** — compressing a large photo library saves meaningful space with no visible tradeoff.",
          ],
        },
      },
      {
        title: "Compression vs. resizing vs. converting — not the same thing",
        table: {
          headers: ["Tool", "What it changes"],
          rows: [
            ["Image Compressor", "File size, via quality/encoding — dimensions stay the same"],
            ["Image Resizer", "Pixel dimensions (width/height) — quality setting unchanged"],
            ["Image Converter", "File format (JPG, PNG, WebP, etc.) — may also change compression method"],
          ],
        },
      },
      {
        title: "How far can you compress before it looks bad?",
        paragraphs: [
          "There's no single right answer — it depends on the image and how it'll be viewed. A photo destined for a small thumbnail tolerates far more compression than the same photo displayed full-screen. That's why a live before/after preview (rather than a fixed setting) is the right way to compress: you can see the actual tradeoff and stop right before quality visibly drops, instead of guessing at a percentage.",
        ],
      },
    ],
  },

  "image-convert": {
    heading: "Everything you need to know about image formats",
    sections: [
      {
        title: "Why does the format even matter?",
        paragraphs: [
          "Different image formats trade off file size, quality, and features (like transparency) differently — using the wrong one for the job means either a needlessly large file or a missing feature you actually needed, like a transparent background.",
        ],
      },
      {
        title: "Which format should you actually use?",
        table: {
          headers: ["Format", "Best for"],
          rows: [
            ["JPG", "Photos where maximum compatibility matters — no transparency support"],
            ["PNG", "Graphics/logos needing transparency, or when you need lossless quality"],
            ["WebP", "The best size-to-quality ratio for the web today, with wide browser support"],
            ["AVIF", "Even smaller than WebP at equal quality, on newer browsers"],
          ],
        },
      },
      {
        title: "Lossy vs. lossless, in plain terms",
        paragraphs: [
          "A lossy format (JPG, and WebP/AVIF at typical settings) discards some image detail to shrink the file — fine for photos, where the human eye doesn't notice. A lossless format (PNG, and WebP/AVIF at their lossless setting) keeps every pixel exactly as-is, at the cost of a larger file — necessary for graphics with sharp edges and flat colors, like logos and screenshots with text, where lossy compression introduces visible artifacts around edges.",
        ],
      },
      {
        title: "A common mistake to avoid",
        paragraphs: [
          "Converting a PNG with transparency to JPG doesn't work the way people sometimes expect — JPG has no alpha channel, so any transparent area gets filled with a solid background color instead. If you need the transparency to survive, convert to WebP, AVIF, or stay on PNG.",
        ],
      },
    ],
  },

  "qr-generator": {
    heading: "Everything you need to know about QR codes",
    sections: [
      {
        title: "What is a QR code?",
        paragraphs: [
          "A QR (Quick Response) code is a two-dimensional barcode that encodes data directly into its pattern of black and white squares — a phone's camera reads the pattern and decodes it instantly, without needing to look anything up in a database. That's an important distinction: a QR code you generate here isn't a link to some third-party redirect service that could expire — it's the data itself, encoded directly.",
        ],
      },
      {
        title: "Types of QR codes and when to use each",
        table: {
          headers: ["Type", "Use case"],
          rows: [
            ["URL", "Linking to a website, menu, or landing page"],
            ["Plain text", "Sharing a short message, address, or note"],
            ["WiFi", "Letting guests join a network without typing a password"],
            ["vCard", "Sharing a contact card that saves directly to a phone"],
          ],
        },
      },
      {
        title: "How QR codes stay readable even when damaged",
        paragraphs: [
          "QR codes include built-in error correction, meaning they can still scan correctly even if part of the code is smudged, torn, or has a logo placed over the center — the format was designed for exactly this kind of real-world wear. That's also why QR codes tolerate a logo overlay reasonably well, as long as it doesn't cover too much of the pattern.",
        ],
      },
      {
        title: "Getting a QR code that actually scans reliably",
        list: {
          items: [
            "Keep strong contrast between the foreground and background color — low-contrast codes fail to scan.",
            "Don't shrink it too far — a QR code needs enough physical size for a camera to resolve its pattern, especially at a distance (a code on a poster needs to be bigger than one in a business card).",
            "Test it with an actual phone camera before printing or publishing at scale.",
          ],
        },
      },
      {
        title: "QR codes vs. barcodes",
        paragraphs: [
          "A traditional barcode (like the one on a product) encodes data in a single line and typically holds far less information — usually just a numeric product code. A QR code encodes data in two dimensions, holding dramatically more data (a full URL, a WiFi password, a contact card) in a similar amount of space. Use **Barcode Generator** instead for something that specifically needs to be a standard product barcode (EAN-13, UPC, Code 128).",
        ],
      },
    ],
  },

  "json-formatter": {
    heading: "Everything you need to know about JSON formatting",
    sections: [
      {
        title: "What is JSON?",
        paragraphs: [
          "JSON (JavaScript Object Notation) is the format almost every modern API, config file, and web service uses to structure data — nested objects and arrays of key-value pairs, written as plain text. It's designed to be easy for programs to parse, which unfortunately makes it uncomfortable for humans to read once it's minified into one long line, which is exactly the state most JSON arrives in from an API response or a build tool.",
        ],
      },
      {
        title: "Why format (beautify) JSON at all?",
        paragraphs: [
          "A formatter reindents that single-line JSON with proper line breaks, indentation and syntax highlighting so you can actually see the structure — which field is nested inside which, where an array starts and ends — instead of scanning a wall of unbroken text for a missing comma.",
        ],
      },
      {
        title: "Common JSON syntax errors this catches",
        list: {
          items: [
            "**Trailing commas** — a comma after the last item in an object or array, which JSON (unlike JavaScript) doesn't allow.",
            "**Unquoted keys** — JSON requires every key to be in double quotes, unlike JavaScript object literals.",
            "**Single quotes instead of double quotes** — JSON strings must use double quotes, not single.",
            "**Mismatched brackets/braces** — a `{` without its closing `}`, or vice versa.",
          ],
        },
      },
      {
        title: "Formatting vs. minifying vs. validating",
        table: {
          headers: ["Tool", "What it does"],
          rows: [
            ["JSON Formatter", "Adds readable indentation and highlighting to valid JSON"],
            ["JSON Minifier", "Strips all whitespace for the smallest possible payload"],
            ["JSON Viewer", "Renders JSON as a collapsible, explorable tree structure"],
          ],
        },
      },
      {
        title: "Where this comes up in practice",
        paragraphs: [
          "Debugging an API response that arrived as one unreadable line, reviewing a config file before committing it, or checking that a payload you're about to send is actually valid JSON before it fails silently somewhere downstream — all common, everyday reasons to reach for a formatter rather than eyeballing raw JSON in a terminal.",
        ],
      },
    ],
  },

  "password-generator": {
    heading: "Everything you need to know about strong passwords",
    sections: [
      {
        title: "What actually makes a password strong?",
        paragraphs: [
          "Strength comes primarily from **length and randomness**, not from a clever pattern only you'd think of. A password's resistance to a brute-force attack grows exponentially with each additional character — a longer password with fewer character types can be stronger than a shorter one stuffed with symbols, because raw length matters more than complexity once you're past a reasonable minimum.",
        ],
      },
      {
        title: "Common password mistakes",
        list: {
          items: [
            "**Reusing the same password** across multiple accounts — one breached site then compromises every other account using it.",
            "**Predictable substitutions** — swapping \"a\" for \"@\" or adding \"123!\" at the end is well known to password-cracking tools and adds far less strength than people assume.",
            "**Personal information** — names, birthdates, and pet names are among the first things attackers try.",
            "**Short passwords, even complex ones** — an 8-character password with symbols is weaker than a 16-character password without them.",
          ],
        },
      },
      {
        title: "How long should a password actually be?",
        table: {
          headers: ["Length", "General guidance"],
          rows: [
            ["Under 12 characters", "Vulnerable to modern brute-force attacks regardless of complexity"],
            ["12–16 characters", "A reasonable minimum for most accounts today"],
            ["16+ characters", "Strongly recommended for anything sensitive (email, banking, password manager master password)"],
          ],
        },
      },
      {
        title: "Why you need a password manager, not memory",
        paragraphs: [
          "Using a unique, random password for every account is only realistic with a password manager doing the remembering — trying to memorize dozens of truly random strings leads people back to reuse or predictable patterns. Generate a password here, save it directly into your password manager, and let it autofill from then on.",
        ],
      },
      {
        title: "Passwords vs. passphrases",
        paragraphs: [
          "A passphrase (several random unrelated words strung together, like \"correct horse battery staple\") is a legitimate alternative to a random character string, and can be easier to type on a device without a password manager — but it needs to be genuinely long (several words) and genuinely random, not a memorable quote or lyric, which defeats the purpose entirely.",
        ],
      },
    ],
  },

  "meta-tag-generator": {
    heading: "Everything you need to know about meta tags",
    sections: [
      {
        title: "What are meta tags?",
        paragraphs: [
          "Meta tags are small pieces of information placed in a page's `<head>` that describe the page to search engines and social platforms — they're invisible to a visitor reading the page, but they control how that page appears in a Google search result or when someone shares the link on social media.",
        ],
      },
      {
        title: "Which meta tags actually matter for SEO",
        table: {
          headers: ["Tag", "What it controls"],
          rows: [
            ["Title", "The clickable headline shown in search results and browser tabs"],
            ["Meta description", "The summary text shown under the title in search results"],
            ["Canonical", "Which URL search engines should treat as the \"real\" one, if the content is reachable at more than one address"],
            ["Open Graph / Twitter Card", "How the link looks when shared on social media (image, title, description)"],
          ],
        },
      },
      {
        title: "Meta tags vs. structured data — different jobs",
        paragraphs: [
          "Meta tags describe the page for basic display purposes (title, description, social preview). Structured data (JSON-LD, generated by **Schema Generator**) goes further, telling search engines what the page actually *is* in a machine-readable way — a recipe, a product, an FAQ, an article — which is what makes a search engine eligible to show a rich result (star ratings, an FAQ dropdown) instead of a plain blue link. Most pages benefit from both.",
        ],
      },
      {
        title: "Common meta tag mistakes",
        list: {
          items: [
            "**Missing or duplicate meta descriptions** across pages — each page should have its own, specific to that page's content.",
            "**Titles that are too long** and get truncated in search results (roughly 50–60 characters is the safe zone).",
            "**Forgetting Open Graph tags entirely** — without them, a shared link often falls back to an ugly, generic preview.",
            "**A canonical tag pointing at the wrong URL** — this actively tells search engines to ignore the page you're trying to rank.",
          ],
        },
      },
    ],
  },

  "robots-txt": {
    heading: "Everything you need to know about robots.txt",
    sections: [
      {
        title: "What is robots.txt?",
        paragraphs: [
          "robots.txt is a plain text file at the root of a domain (yoursite.com/robots.txt) that tells search engine crawlers which parts of the site they're allowed to crawl. It's a voluntary instruction, honored by well-behaved crawlers like Googlebot, not an access control mechanism — it can't stop anyone from actually visiting a URL.",
        ],
      },
      {
        title: "What robots.txt can — and can't — do",
        paragraphs: [
          "This is the single most common misunderstanding: **robots.txt does not reliably keep a page out of search results.** It stops crawling, but a page that's blocked from crawling can still appear in search results (usually with no description) if other sites link to it — because Google already knows the URL exists, it just can't read its content. If you need a page fully excluded from search results, use a `noindex` meta tag on the page itself instead, which requires the page to be crawlable so the crawler can actually see that instruction.",
        ],
      },
      {
        title: "The directives, explained",
        table: {
          headers: ["Directive", "What it does"],
          rows: [
            ["User-agent", "Which crawler the following rules apply to (`*` means all)"],
            ["Disallow", "A path the crawler shouldn't crawl"],
            ["Allow", "An exception to a broader Disallow rule"],
            ["Sitemap", "Points crawlers to your XML sitemap's location"],
          ],
        },
      },
      {
        title: "robots.txt vs. noindex vs. sitemap",
        table: {
          headers: ["", "Purpose"],
          rows: [
            ["robots.txt", "Controls what gets crawled"],
            ["noindex meta tag", "Controls what gets shown in search results (page must still be crawlable)"],
            ["Sitemap", "Helps crawlers discover and prioritize pages faster"],
          ],
        },
      },
      {
        title: "A mistake that can accidentally de-index a whole site",
        paragraphs: [
          "A stray `Disallow: /` (blocking the entire site) is a surprisingly common accident — often left over from a staging environment's robots.txt that got deployed to production by mistake. Always check a live site's robots.txt after deployment, not just once during setup.",
        ],
      },
    ],
  },

  "sitemap-generator": {
    heading: "Everything you need to know about XML sitemaps",
    sections: [
      {
        title: "What is an XML sitemap?",
        paragraphs: [
          "An XML sitemap is a structured file listing a site's pages, so search engines can discover them efficiently rather than relying purely on following links from page to page. It's especially useful for large sites, new sites with few external links pointing in yet, and pages that aren't well-connected through internal navigation.",
        ],
      },
      {
        title: "What a sitemap does — and doesn't — guarantee",
        paragraphs: [
          "A sitemap helps search engines **discover** pages faster and understand the site's structure — it does not guarantee those pages get **indexed** or rank well. Indexing still depends on content quality, crawl budget, and whether the page is actually worth showing in search results. Think of it as making pages easier to find, not a fast-track to ranking.",
        ],
      },
      {
        title: "What each field actually influences",
        table: {
          headers: ["Field", "Google's actual usage"],
          rows: [
            ["lastmod", "Used as a genuine freshness signal — keep it accurate, don't fake it"],
            ["changefreq", "Google has said it's mostly ignored today"],
            ["priority", "Also mostly ignored — relative priority within your own site, not compared across sites"],
          ],
        },
      },
      {
        title: "Sitemap vs. robots.txt — complementary, not competing",
        paragraphs: [
          "robots.txt controls what crawlers are *allowed* to crawl; a sitemap tells them what exists and where to find it. Reference your sitemap's URL directly in robots.txt (`Sitemap: https://yoursite.com/sitemap.xml`) so both work together — a crawler that respects robots.txt will also pick up the sitemap reference from the same file.",
        ],
      },
      {
        title: "After generating: submit it",
        paragraphs: [
          "Generating the file is only half the job — submit it directly in Google Search Console and Bing Webmaster Tools for faster discovery, in addition to referencing it in robots.txt. A sitemap that's valid but never submitted anywhere still works, just more slowly, since crawlers eventually find it via robots.txt on their own schedule.",
        ],
      },
    ],
  },

  // ─── PDF ─────────────────────────────────────────────────────────────────

  "pdf-split": {
    heading: "Everything you need to know about splitting PDFs",
    sections: [
      {
        title: "What does splitting a PDF do?",
        paragraphs: [
          "Splitting breaks one PDF into multiple separate files — either every page as its own file, or specific page ranges you define. The content of each page is copied exactly as-is; nothing is re-rendered or re-compressed in the process.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Pulling one chapter or section** out of a large report or book to share on its own.",
            "**Separating a scanned batch** — a scanner that saved 50 pages as one file, when you actually needed 10 separate documents.",
            "**Sending only part of a document** without exposing the rest of it.",
          ],
        },
      },
      {
        title: "Split vs. extract vs. remove pages",
        table: {
          headers: ["Tool", "What it does"],
          rows: [
            ["Split PDF", "Breaks one file into several output files"],
            ["Extract PDF Pages", "Pulls specific pages into one new file, leaving the original untouched"],
            ["Remove PDF Pages", "Deletes specific pages, keeping the rest as one file"],
          ],
        },
      },
    ],
  },

  "word-to-pdf": {
    heading: "Everything you need to know about converting Word to PDF",
    sections: [
      {
        title: "Why convert to PDF at all?",
        paragraphs: [
          "A Word document looks different depending on the software, fonts, and screen it's opened on — a PDF locks the layout down so it looks identical everywhere, which is exactly what you want once a document is finished and ready to send, rather than still being edited.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Sending a finished document** — a contract, invoice, or report that shouldn't be edited further by the recipient.",
            "**Submitting to a portal** that requires PDF specifically (many application and government portals do).",
            "**Preserving exact formatting** across different computers, since a PDF won't reflow if the recipient doesn't have the same fonts installed.",
          ],
        },
      },
      {
        title: "Going back the other way",
        paragraphs: [
          "If you later need to edit content that only exists as a PDF, **PDF to Word** does the reverse conversion — extracting the text and layout back into an editable .docx file.",
        ],
      },
      {
        title: "How to convert Word to PDF, step by step",
        paragraphs: [
          "**1. Save your document as .docx first.** This tool is built for .docx, the modern Word format. If your file is still an older .doc, open it in Word or a compatible word processor and use Save As to save a .docx copy. Check it is under the 20 MB limit while you are there.",
          "**2. Upload the .docx file.** Drag the file onto the upload area or click to browse and select it. There is no button to press: processing starts automatically as soon as you choose the file. No account or sign-in is needed, and there are no settings to choose.",
          "**3. Wait for the layout to finish, then download the PDF.** The document's headings, paragraphs, lists, and tables are laid out automatically to fit the content, page by page. When the converted file is ready, download it and save it with a clear name — for example, keep the original filename and change the extension, so `report-final.docx` becomes `report-final.pdf` and the two versions are easy to tell apart later.",
          "**4. Open the PDF and check it before you send it.** Skim the whole document, not just the first page: check headings are where you expect them, tables have not split awkwardly across a page break, and nothing important is missing. Because this is a text-fidelity conversion rather than a pixel-exact copy, the layout may differ slightly from Word. If the result looks right, it is ready to send; if not, fix the source .docx and convert it again. Your original Word file is never changed.",
        ],
      },
      {
        title: "Who converts Word to PDF — and what for",
        paragraphs: [
          "**Freelancers and consultants sending a final deliverable.** A proposal, report, or scope of work is finished when the client receives it, and a PDF makes that clear: the client can read it on any device and cannot accidentally edit a figure or reflow a paragraph. The freelancer keeps the editable .docx and sends the PDF as the version of record.",
          "**Keeping a finished version on file.** Teams that revise documents constantly need a way to freeze a version. A contract signed off in March, a policy approved in June, a set of meeting minutes — saved as PDF, each is a fixed record of what was agreed, while the .docx remains available if a new version is needed later.",
          "**Printing at a print shop or a shared printer.** Word documents can reflow when the printer's computer does not have the same fonts installed, so a carefully laid-out document can come back with different line breaks. A PDF locks the layout down before it reaches the printer, so what you checked on screen is what comes out on paper.",
        ],
      },
      {
        title: "What \"text fidelity\" means in practice",
        paragraphs: [
          "The page promises text fidelity rather than a pixel-exact copy, and it is worth understanding what that covers before you convert an important document. What carries over is the structure of your writing: headings at the right level, paragraphs in order, numbered and bulleted lists, table rows, and bold and italic emphasis within the text. A reader of the PDF will get the same words, in the same order, with the same emphasis.",
          "What does not carry over is the visual dressing. Images are not reproduced in the PDF at all, so a document that depends on a chart, logo, or photograph will come out without it. Complex table styling — shaded cells, merged layouts, coloured borders — is simplified, and custom fonts or colours are not reproduced either. The result is a clean, readable PDF of your text, not a photograph of your Word screen.",
          "That trade-off suits most everyday conversions very well. A letter, a report, a set of terms, or an essay is mostly words, and those words survive intact. It suits a heavily designed document badly: if your .docx is really a poster or brochure built around images and precise positioning, expect the PDF to look plainer, and check it before relying on it. If the meaning lives in the text, convert with confidence; if it lives in the pictures or the exact layout, look at the result first.",
        ],
      },
      {
        title: "Before you convert: a quick checklist",
        list: {
          items: [
            "**Confirm the format is .docx.** An older .doc will not convert — save a .docx copy first.",
            "**Check the file size.** The limit is 20 MB per file. If your document is close to that limit, it is probably the embedded images pushing it up, and they will not appear in the PDF anyway.",
            "**Decide whether images matter.** If a picture, chart, or logo is essential to the document, this tool will leave it out. Either accept a text-only PDF or use a converter that reproduces images.",
            "**Proofread the .docx, not just the PDF.** Spelling mistakes and wrong figures carry over exactly. Fix them in Word, then convert the corrected file.",
            "**Keep the original.** The .docx is your editable master copy. Save the PDF alongside it with a matching name, so you can always go back and produce a corrected PDF from the same source.",
          ],
        },
      },
    ],
  },

  "pdf-to-jpg": {
    heading: "Everything you need to know about converting PDF to JPG",
    sections: [
      {
        title: "What does this actually produce?",
        paragraphs: [
          "Each page of the PDF is rendered as its own JPG image — useful when you need a page as a picture rather than a document, since a JPG can be dropped straight into a slide deck, a design tool, or a social post in a way a PDF file usually can't.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Pulling a diagram or chart** out of a report to use as a standalone image.",
            "**Sharing a document preview** somewhere that only accepts images, not file attachments.",
            "**Multi-page PDFs** convert to one JPG per page — download them together as a .zip when converting more than one page.",
          ],
        },
      },
      {
        title: "Going the other direction",
        paragraphs: [
          "If you're starting from images instead — say, a stack of scanned photos or screenshots — **JPG to PDF** combines them into a single shareable document instead.",
        ],
      },
      {
        title: "How to convert PDF to JPG, step by step",
        paragraphs: [
          "**1. Upload your PDF.** Drag the PDF onto the upload area or click to browse and select it. Each file can be up to 20 MB. If your PDF is password-protected, unlock it first with the Unlock PDF tool — encrypted files cannot be processed directly.",
          "**2. Choose which pages to convert, if you do not want them all.** The page-range field is optional. Leave it blank and every page becomes a JPG. To convert only certain pages, type comma-separated page numbers or ranges, for example `1, 3, 5-8` — pages 1 and 3, plus 5 to 8, skipping the rest. Page 1 is the first page of the PDF as it opens, so count from the cover, not from the first numbered page inside the document.",
          "**3. Let it process — there is no button to press.** Processing starts automatically as soon as you choose the file, so there is nothing to click to begin. Wait for the result: each selected page is rendered as its own JPG image. A long document takes a few extra seconds.",
          "**4. Download the images.** A single page downloads as one JPG; more than one page downloads together as a .zip file. Unzip it and check the images: open one or two and confirm the right pages came out, the text is readable, and nothing is cut off. Only then drop them into your slides, design, or post.",
        ],
      },
      {
        title: "Who converts PDF to JPG — and what for",
        paragraphs: [
          "**Sharing a page where PDFs do not work.** Many messaging apps, social platforms, and chat groups accept images but will not preview a PDF attachment — or will not accept one at all. A teacher sharing one page of a handout in a class group chat, or a club secretary posting a poster page, will get a far better result from a JPG, which shows up inline as a picture instead of an unopened file.",
          "**Posting a document page on social media.** A certificate, an award page, a poster, or the cover page of a report is often shared as a post or a story, and social platforms want images. Converting just that page gives you a file you can upload directly, crop, or add to a carousel — without sharing the whole document.",
          "**Using a PDF page as an illustration on a website or blog.** A page from a report — a chart, a map, a table of results — often makes a better illustration than a link to the full PDF, which most visitors will not open. As a JPG, that page can sit inside an article, where readers see it immediately. Convert only the pages you need, and you keep the download small.",
        ],
      },
      {
        title: "JPG images from a PDF: what you actually get",
        paragraphs: [
          "Each page you convert becomes one JPG file — a picture of that page, not an editable document. Text in the JPG is no longer selectable or searchable: you cannot copy a paragraph out of it, and a search engine will not read the words inside it. If you need the words, keep the original PDF; use the JPG only where a picture is what the destination wants.",
          "Quality is the second thing to get straight. Images are rendered at a resolution suited for screen use and standard printing, which covers slides, websites, social posts, and ordinary printouts. It does not promise the very high resolution needed for large-format or professional print work — for that, the page suggests working with the original PDF directly. If it looks sharp on screen and prints cleanly at normal size, it is doing its job.",
          "File handling follows from the one-image-per-page rule. A single page gives you a single JPG. Several pages give you a .zip containing one JPG per page, which keeps a long document's images together in one download. Rename the images after unzipping if you need them to match a naming scheme.",
        ],
      },
      {
        title: "Before you convert: a quick checklist",
        list: {
          items: [
            "**Check the file size.** The limit is 20 MB per file. A very long or image-heavy PDF may exceed it — if so, split it with the Split PDF tool first and convert the part you need.",
            "**Unlock a protected PDF first.** Encrypted files cannot be processed directly, so run the file through the Unlock PDF tool before uploading it here.",
            "**Count the pages from the cover.** Page 1 in the range field is the first page of the PDF file, which may be a cover or title page rather than the document's own page 1.",
            "**Convert only the pages you need.** Leaving the range blank converts the whole document, which is wasteful for a 40-page report when you only want one chart. Typing the exact pages keeps the .zip small.",
            "**Keep the original PDF.** The JPGs are pictures of pages, not replacements for the document. Keep the PDF so you still have searchable, copyable text.",
          ],
        },
      },
    ],
  },

  "jpg-to-pdf": {
    heading: "Everything you need to know about converting JPG to PDF",
    sections: [
      {
        title: "What does this actually produce?",
        paragraphs: [
          "Each image you upload becomes one page of a single PDF document, in the order you arrange them — a straightforward way to turn a stack of photos, scans, or screenshots into one shareable file instead of several loose images.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Submitting scanned photos of a document** (an ID, a signed form) as a single PDF instead of several separate image files.",
            "**Compiling a photo set** into one document for printing or archiving.",
            "**Meeting a portal's requirement** for a PDF upload when all you have are images.",
          ],
        },
      },
      {
        title: "Order matters",
        paragraphs: [
          "The output follows the exact order you arrange the images in before converting — check the sequence before downloading, since fixing page order afterward means either re-converting or using **PDF Organizer** on the result.",
        ],
      },
      {
        title: "How to convert JPG to PDF, step by step",
        paragraphs: [
          "**1. Gather your images first.** Collect the JPG or PNG files you want in the PDF — photos from your phone, scans of a document, screenshots — and check each one opens properly. A blurry or sideways photo stays blurry or sideways in the PDF, so fix or retake the bad ones now, while it costs nothing. If a file is over the 20 MB limit, shrink it first with the Image Compressor or Image Resizer; the converter will not accept it as it stands.",
          "**2. Upload one or more images.** Drag the files onto the upload area or use the file picker to select them. You can upload a single image or a whole batch at once. Processing starts automatically as soon as the images are chosen; there is no separate button to press and no waiting room to sit in.",
          "**3. Drag the thumbnails into page order.** The finished PDF follows exactly the order you arrange on screen, first thumbnail to last page. This is the step that decides whether your document reads properly, so take a moment: if you are converting scans of a multi-page form, read the page numbers in order. A title or cover image, if you have one, goes first.",
          "**4. Download the PDF and check it before you send it.** Download the resulting file and open it. Skim through the pages and confirm the order is right and nothing is missing — a ten-image batch should give you a ten-page PDF. If a page is out of place, re-upload the images, arrange them correctly, and convert again; your originals are never changed, so you can repeat the process as often as you like. Only attach or upload the PDF once you have looked at it yourself.",
        ],
      },
      {
        title: "Who converts JPGs to PDF — and what for",
        paragraphs: [
          "**Expense claims and receipts.** Receipts live as photos on a phone: a taxi fare here, a lunch there, a hotel bill at the end of a trip. Finance departments and expense apps usually want one document, not a dozen loose images. Photograph each receipt as you go, convert the set into a single PDF at the end of the month, and submit one tidy file where every receipt is a page in date order.",
          "**Teachers and tutors.** Worksheets, handwritten notes, and marked homework often exist only on paper or as phone photos. A teacher photographing a set of revision sheets can combine them into one PDF handout and share a single file with a class instead of sending ten separate images that students have to open one by one.",
          "**Artists and photographers building a portfolio.** A portfolio sent as separate image files is easy to skim past and easy to lose track of. The same images combined into one PDF open as a sequence: cover image first, then the work in the order the artist chose, each image on its own page. It prints cleanly, attaches to a single email, and reads the same on the recipient's phone as on their laptop.",
        ],
      },
      {
        title: "What converting does — and doesn't do",
        paragraphs: [
          "Converting JPG to PDF is a packaging job, not an editing job. Each image you upload becomes one page of a single PDF document, in the order you arranged. Nothing about the image itself changes: the page states that images are embedded as-is, with no re-compression, so they look exactly as sharp as the originals. That is good news for quality, and it has one consequence worth knowing — the PDF's file size is roughly the sum of your images, so ten phone photos can easily produce a file too large to email. If that happens, run the result through Compress PDF afterwards, as the page itself suggests.",
          "What it does not do is just as important. A converted scan is still a picture of text, not real text: you cannot search it, copy a paragraph out of it, or select a line with your cursor. If you need that, the page points to PDF OCR as the next step. Nor does converting straighten a crooked scan, crop a photo, or fix the brightness — those are image-editing jobs, and they need to happen before you upload.",
        ],
      },
      {
        title: "Before you convert: a quick checklist",
        list: {
          items: [
            "**Check every image opens.** A corrupted or half-downloaded image will not convert well. Open each file once on your own device before uploading.",
            "**Confirm the order on screen.** The PDF follows your arrangement exactly, and the only fix for a wrong order is to convert again — or to reorder the result with PDF Organizer.",
            "**Put the cover first.** If one image is a title page, a front cover, or the first page of a document, drag it to the front of the queue before downloading.",
            "**Watch the total size.** Images are embedded without re-compression, so large photos add up fast. If the PDF ends up too big for email or a portal upload, compress it with Compress PDF after converting — convert first, compress once, rather than shrinking every image separately.",
            "**Keep your originals.** Converting never edits your source images, so keep them somewhere safe. If you later want the images back out of the PDF, PDF to JPG extracts them again.",
          ],
        },
      },
    ],
  },

  "pdf-rotate": {
    heading: "Everything you need to know about rotating PDF pages",
    sections: [
      {
        title: "Why does a PDF end up sideways in the first place?",
        paragraphs: [
          "This almost always comes from scanning — a page fed into a scanner the wrong way up, or a document originally created in landscape and scanned as portrait. The content itself is fine; it's just displayed at the wrong angle.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Fixing a sideways or upside-down scan** without re-scanning the original.",
            "**Correcting individual pages** in an otherwise correctly-oriented document, if only some pages were scanned the wrong way.",
          ],
        },
      },
      {
        title: "A quick note on angles",
        paragraphs: [
          "Rotation is applied per the angle you choose — 90° clockwise, 180° (upside down), or 90° counter-clockwise — and doesn't affect the actual page content, only how it's displayed and printed.",
        ],
      },
    ],
  },

  "pdf-unlock": {
    heading: "Everything you need to know about unlocking PDFs",
    sections: [
      {
        title: "What does \"unlocking\" a PDF actually mean?",
        paragraphs: [
          "PDFs can carry two different kinds of protection: an **open password** (required just to view the file at all) and **restrictions** (the file opens freely, but printing, copying, or editing is disabled — set with a separate owner password). This tool is for documents you own and whose password you know — enter it and we remove whichever protection it unlocks. We don't remove protection from a file without its correct password.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Removing a password you no longer need** on your own document, for easier day-to-day access.",
            "**Lifting print/copy restrictions** you set yourself on a file you have the rights to use freely.",
          ],
        },
      },
      {
        title: "Going the other direction",
        paragraphs: [
          "If you need to *add* protection instead — say, before sending a sensitive document — **Protect PDF** adds a password the recipient will need to open the file.",
        ],
      },
    ],
  },

  "pdf-protect": {
    heading: "Everything you need to know about password-protecting PDFs",
    sections: [
      {
        title: "What does password protection actually do?",
        paragraphs: [
          "Adding a password encrypts the PDF so it can't be opened at all without that password — appropriate when a document contains sensitive information (financial details, personal records, contracts) and you want to be sure only the intended recipient can read it, even if the file itself ends up somewhere it shouldn't.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Sending sensitive documents by email**, where the transport itself isn't guaranteed secure.",
            "**Sharing financial or personal records** that shouldn't be readable if the file is forwarded or misplaced.",
          ],
        },
      },
      {
        title: "Share the password separately",
        paragraphs: [
          "Send the password through a different channel than the file itself (a text message rather than the same email) — encrypting a file and then attaching the password in the same message defeats the purpose if that email is intercepted or forwarded as a whole.",
        ],
      },
    ],
  },

  "pdf-watermark": {
    heading: "Everything you need to know about PDF watermarks",
    sections: [
      {
        title: "What is a watermark for?",
        paragraphs: [
          "A watermark stamps text across every page of a document — commonly used to mark a document as a draft, assert copyright or confidentiality, or signal a document's source before it's distributed.",
        ],
      },
      {
        title: "This is a text watermark specifically",
        paragraphs: [
          "The watermark is text you type in, not a logo or image file — rendered large, gray, and diagonally across the center of every page at an opacity you control. For \"DRAFT,\" \"CONFIDENTIAL,\" a company name, or any other short text mark, this is a quick one-step job; an image-based logo watermark isn't what this specific tool produces.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Marking a document \"DRAFT\" or \"CONFIDENTIAL\"** before it's shared for review.",
            "**Deterring unauthorized redistribution** of a document by making its source visibly traceable.",
          ],
        },
      },
      {
        title: "Keep it readable",
        paragraphs: [
          "A watermark set too dark can make the underlying content hard to read — a lower opacity is the common convention specifically because it stays visible without interfering with the actual text; the diagonal placement and center position are fixed, not adjustable.",
        ],
      },
    ],
  },

  "pdf-page-numbers": {
    heading: "Everything you need to know about adding page numbers to PDFs",
    sections: [
      {
        title: "Why add page numbers after the fact?",
        paragraphs: [
          "Documents assembled from multiple sources — merged PDFs, scanned pages, or exports from software that doesn't number pages — often need numbering added afterward rather than relying on numbering baked into the original content.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Printed documents** that need page references for physical handling or citation.",
            "**Legal or contractual documents** where page numbers matter for referencing specific clauses.",
            "**Merged documents** where the original files had inconsistent or no numbering.",
          ],
        },
      },
      {
        title: "Starting number and position",
        paragraphs: [
          "You can start numbering from any number (useful if this document is a continuation of another) and choose where the number sits on the page — bottom center is the most common convention for readability.",
        ],
      },
    ],
  },

  "pdf-remove-pages": {
    heading: "Everything you need to know about removing PDF pages",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Deletes the specific pages you choose from a PDF, keeping everything else as a single document with the remaining pages renumbered in sequence.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Removing a blank or irrelevant page** a scanner picked up by mistake.",
            "**Cutting a section** you don't want to distribute, without needing to keep it as a separate file.",
          ],
        },
      },
      {
        title: "One limit worth knowing",
        paragraphs: [
          "You can't remove every page — at least one has to remain, since the result wouldn't be a valid document otherwise. If you list the same page number more than once, it's only removed once; duplicates in your list don't cause an error or remove an extra page by mistake.",
        ],
      },
      {
        title: "Remove vs. extract — opposite jobs",
        paragraphs: [
          "Remove Pages keeps everything *except* the pages you specify; **Extract PDF Pages** does the opposite — pulling out *only* the pages you specify into a new file, leaving the original untouched. Use whichever matches what you actually want to keep.",
        ],
      },
    ],
  },

  "pdf-extract-pages": {
    heading: "Everything you need to know about extracting PDF pages",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Pulls the specific pages you choose out of a PDF and saves them as a new, separate file — the original document is left completely untouched.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Sharing one section** of a large document without sending the whole thing.",
            "**Pulling a signed page** out of a longer contract for a standalone record.",
            "**Isolating a chapter** from a book or report for separate distribution.",
          ],
        },
      },
      {
        title: "Extract vs. remove — opposite jobs",
        paragraphs: [
          "Extract keeps *only* the pages you specify as a new file; **Remove PDF Pages** does the opposite — deleting the pages you specify and keeping everything else. Pick whichever matches what you actually want in the final result.",
        ],
      },
    ],
  },

  "pdf-metadata": {
    heading: "Everything you need to know about PDF metadata",
    sections: [
      {
        title: "What is PDF metadata?",
        paragraphs: [
          "Metadata is the information about a document that isn't part of its visible content — title, author, subject, and keywords, stored in the file itself and shown in a file's \"Properties\" panel or picked up by search tools and document management systems.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Correcting an inaccurate author or title** left over from the software that originally created the file.",
            "**Adding keywords** so a document is easier to find in a search-based document management system.",
            "**Removing identifying information** before sharing a document externally.",
          ],
        },
      },
      {
        title: "This doesn't touch the visible content",
        paragraphs: [
          "Editing metadata changes only this behind-the-scenes information — the actual pages, text, and formatting a reader sees remain completely unaffected.",
        ],
      },
    ],
  },

  "pdf-sign": {
    heading: "Everything you need to know about signing PDFs",
    sections: [
      {
        title: "What does adding a signature actually do?",
        paragraphs: [
          "This places a signature (typed or drawn) directly onto a page of the PDF, at the position you choose — a straightforward way to sign a document without printing, physically signing, and re-scanning it.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Signing a contract or agreement** sent to you as a PDF, without a printer on hand.",
            "**Approving a document quickly** where a full digital-signature platform would be overkill.",
          ],
        },
      },
      {
        title: "A note on what kind of \"signature\" this is",
        paragraphs: [
          "This adds a visual signature to the document — appropriate for everyday approvals and low-stakes agreements. For documents requiring a legally certified digital signature (with cryptographic verification and an audit trail), check whether your specific use case requires a dedicated e-signature platform instead.",
        ],
      },
    ],
  },

  "pdf-organize": {
    heading: "Everything you need to know about organizing PDF pages",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Lets you visually drag pages into a new order within a single PDF — no pages are added or removed, just rearranged, which makes this the right tool when the *sequence* is wrong rather than the *content*.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Fixing page order** after a merge or scan put pages in the wrong sequence.",
            "**Restructuring a document** — moving an appendix, reordering chapters — without touching the content itself.",
          ],
        },
      },
      {
        title: "Every page, exactly once",
        paragraphs: [
          "The new order you specify has to include every page from the original document exactly once — it's a reordering operation, not a way to drop a page in the same step. If you also need to remove a page, do that with Remove PDF Pages either before or after reordering.",
        ],
      },
      {
        title: "Organize vs. merge vs. split",
        table: {
          headers: ["Tool", "What it changes"],
          rows: [
            ["Organize", "Page order within one file"],
            ["Merge", "Combines multiple files into one"],
            ["Split", "Breaks one file into several"],
          ],
        },
      },
    ],
  },

  // ─── Image ───────────────────────────────────────────────────────────────

  "image-resize": {
    heading: "Everything you need to know about resizing images",
    sections: [
      {
        title: "What does resizing actually change?",
        paragraphs: [
          "Resizing changes an image's pixel dimensions — its width and height — without necessarily changing its format or compression. This is different from compressing, which shrinks file size at the same dimensions by adjusting quality instead.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Meeting an exact size requirement** — a profile photo, a banner ad, a platform's upload spec.",
            "**Reducing file size by shrinking dimensions** for images that don't need to be shown at full resolution.",
            "**Preparing consistent thumbnails** across a set of images.",
          ],
        },
      },
      {
        title: "Understanding the \"fit\" options",
        table: {
          headers: ["Fit mode", "What it does"],
          rows: [
            ["Cover", "Fills the target size exactly, cropping any excess"],
            ["Contain", "Fits entirely within the target size, may add empty space"],
            ["Fill", "Stretches to the exact target size, may distort proportions"],
            ["Inside / Outside", "Shrinks or grows only, preserving the original aspect ratio"],
          ],
        },
      },
      {
        title: "How to resize an image, step by step",
        paragraphs: [
          "**1. Start from the best original you have.** Resizing can only work with the pixels an image already contains, so always resize from the highest-resolution version you have — the original photo, not a copy that has already been shrunk or sent through a chat app.",
          "**2. Upload your image.** Drag it onto the upload area or use the file picker. Files up to 20 MB are accepted. Processing starts automatically once the image is chosen.",
          "**3. Enter the target width and height in pixels.** Type the dimensions you need into the width and height boxes — the placeholders suggest 800 by 600, but any size will do. You can enter the width and/or the height, so if only one dimension matters, fill in that one. Check where the image is going first: a platform's spec or a form's requirement usually states the exact dimensions.",
          "**4. Choose a fit mode — this is the decision that matters.** The five modes decide what happens when your image's shape does not match the target shape. Read the fit-mode guide below before you choose — the right mode depends entirely on what the image is for.",
          "**5. Download and check the result at the size it will be seen.** Open the downloaded image and look at it at its real display size. Check that nothing important was cropped away and that faces and text are not stretched. If it is wrong, change the fit mode and resize again — your original is never changed.",
        ],
      },
      {
        title: "The 5 fit modes, explained",
        paragraphs: [
          "**Cover — crop to fill.** Cover scales the image until it completely fills the target dimensions, then crops whatever spills over the edges. Use it when the frame must be filled exactly and losing a little from the edges is acceptable: profile photos, avatars, thumbnails, and banner images.",
          "**Contain — fit within.** Contain scales the whole image down until it fits inside the target dimensions, leaving empty space where the shapes do not match. Nothing is cropped and nothing is distorted. Use it when the entire image must stay visible — a product photo, a diagram, a screenshot, or a logo.",
          "**Fill — stretch.** Fill forces the image to the exact target width and height, stretching it if the shapes do not match. It is the only mode that guarantees the exact dimensions with no cropping and no empty space, and the only one that can distort the image. Use it rarely — only when the shape difference is tiny, or when exact dimensions matter more than proportions.",
          "**Inside — shrink only.** Inside scales the image down to fit within the target size, but only if the image is larger than the target; a smaller image is left untouched. Use it to cap an image's size without ever enlarging a small image and making it soft.",
          "**Outside — grow only.** Outside is the mirror image: it scales the image up to cover the target size, but only if the image is smaller; a larger image is left alone. Use it when a minimum size is required, accepting that the enlarged result will be softer.",
        ],
      },
      {
        title: "Who resizes images — and what for",
        paragraphs: [
          "**Shrinking phone photos for upload forms.** A photo straight from a phone is often several megabytes, and many forms, portals, and email attachments reject it. Resizing it down to the dimensions the form actually displays — a few hundred pixels wide, in most cases — makes the file small enough to upload without any visible loss.",
          "**Standardising product photos for a listing.** A shop or marketplace listing looks unprofessional when one product photo is tall, the next is wide, and the third is a different size again. Resizing every photo to the same dimensions with the same fit mode — usually Cover — gives the listing a clean, consistent grid.",
          "**Preparing screenshots for documents and slides.** A full-screen screenshot is far larger than the space it will occupy in a document or a presentation slide, and dropping it in at full size bloats the file. Resizing the screenshot to roughly the width it will be displayed at keeps the document light while the text in the screenshot stays perfectly readable.",
        ],
      },
      {
        title: "Before you resize: a quick checklist",
        list: {
          items: [
            "**Check the required dimensions first.** Look up the platform's spec, the form's requirement, or your layout's image size before you resize.",
            "**Pick the fit mode before you download.** The mode, not the numbers, decides whether anything is cropped, stretched, or left with empty space.",
            "**Keep the original.** Resizing never edits your source image, so keep the full-size original somewhere safe. If you later need a different size, resize the original again rather than resizing the resized copy.",
            "**Resize for the display size, not the file size.** If the image will be shown at 800 pixels wide, resizing it to 800 pixels wide is the right move. For a smaller file at the same dimensions, use Image Compressor instead.",
            "**Check faces and text after a Cover resize.** Cover crops the edges, and the edges are exactly where faces, logos, and captions tend to sit.",
          ],
        },
      },
    ],
  },

  "image-crop": {
    heading: "Everything you need to know about cropping images",
    sections: [
      {
        title: "What does cropping do?",
        paragraphs: [
          "Cropping cuts an image down to a smaller rectangular region you define — removing everything outside that area permanently, rather than resizing or scaling the existing content.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Removing unwanted background** or edges from a photo.",
            "**Matching a specific aspect ratio** required by a platform (square for a profile photo, 16:9 for a thumbnail).",
            "**Focusing attention** on the relevant part of a wider photo.",
          ],
        },
      },
      {
        title: "Crop vs. resize — different jobs",
        paragraphs: [
          "Cropping removes part of the image; **Image Resizer** changes the dimensions of the whole image without cutting anything out. If you need both — a specific area at a specific size — crop first, then resize the result.",
        ],
      },
    ],
  },

  "image-rotate": {
    heading: "Everything you need to know about rotating images",
    sections: [
      {
        title: "Why does a photo end up sideways?",
        paragraphs: [
          "This is usually a camera orientation issue — a phone photo taken sideways sometimes displays correctly on the device that took it (thanks to orientation metadata) but sideways everywhere else, especially after the metadata is stripped or ignored by another platform.",
        ],
      },
      {
        title: "What this tool actually offers",
        paragraphs: [
          "Three fixed options: 90° clockwise, 180°, or 90° counter-clockwise. That covers every case of a photo or scan that's sideways or upside-down, but it's not a tool for straightening a slightly tilted image by a few degrees — there's no custom-angle input.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Fixing a sideways or upside-down photo** before uploading it somewhere that ignores orientation metadata.",
            "**Correcting a scan that fed into the scanner rotated** a quarter- or half-turn from upright.",
            "**Preparing an image for a layout** that expects a specific orientation (portrait vs. landscape).",
          ],
        },
      },
      {
        title: "Width and height after rotating",
        paragraphs: [
          "180° keeps the same width and height. A 90° rotation in either direction swaps them — a 1200×800 landscape photo becomes 800×1200 after a quarter-turn — since the rotation itself doesn't add or crop any pixels, it just turns the whole frame.",
        ],
      },
    ],
  },

  "svg-converter": {
    heading: "Everything you need to know about converting SVG files",
    sections: [
      {
        title: "Why convert an SVG to a raster format?",
        paragraphs: [
          "SVG is a vector format, understood by browsers and design tools but not by every platform — converting it to PNG, JPG, or WebP produces a fixed-resolution raster image that works anywhere an image is accepted, at the cost of losing the ability to scale infinitely without quality loss.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**A platform that doesn't accept SVG uploads** (many social platforms and older systems don't).",
            "**Embedding a logo or icon** somewhere that expects a standard image format.",
            "**Generating a specific pixel size** from a vector source for a favicon or app icon.",
          ],
        },
      },
      {
        title: "Choosing an output size",
        paragraphs: [
          "Since SVG has no fixed resolution, you choose the pixel width for the converted output — pick a size at least as large as the biggest place you'll display it, since (unlike the original SVG) the raster result won't scale up without losing quality.",
        ],
      },
    ],
  },

  "favicon-generator": {
    heading: "Everything you need to know about favicons",
    sections: [
      {
        title: "What is a favicon?",
        paragraphs: [
          "A favicon is the small icon shown in a browser tab, bookmark list, and (on mobile) when a site is added to a home screen. It needs to exist in several different sizes to look sharp across all those contexts, from a 16×16 tab icon up to a 512×512 app icon.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Launching a new website** — a missing favicon shows a generic blank-page icon in browser tabs.",
            "**Preparing for a home-screen icon** on mobile, which needs a larger, dedicated size.",
          ],
        },
      },
      {
        title: "Start with a square, simple image",
        paragraphs: [
          "A favicon is shown very small, so a simple, high-contrast square logo works far better than a detailed image — fine text or intricate detail disappears entirely at 16×16 pixels.",
        ],
      },
    ],
  },

  "image-to-base64": {
    heading: "Everything you need to know about Base64-encoding images",
    sections: [
      {
        title: "What does this actually do?",
        paragraphs: [
          "Base64 encoding turns an image's binary data into a plain text string that can be embedded directly inside HTML, CSS, or JSON — instead of linking to a separate image file, the image data itself lives inline in the code.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Embedding a small icon directly in CSS** as a `data:` URL, avoiding an extra network request.",
            "**Sending an image inside a JSON payload** to an API that expects text, not binary files.",
            "**Avoiding broken image links** in an email template, where inline images are more reliable than linked ones.",
          ],
        },
      },
      {
        title: "One tradeoff worth knowing",
        paragraphs: [
          "A Base64-encoded image is roughly 33% larger than the original binary file — fine for small icons, but not a good substitute for normal image hosting on larger photos, where the size increase and lack of caching outweigh the convenience.",
        ],
      },
    ],
  },

  "base64-to-image": {
    heading: "Everything you need to know about decoding Base64 to images",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Takes a Base64-encoded string — the kind embedded in HTML, CSS, or a JSON API response — and decodes it back into a normal, downloadable image file.",
        ],
      },
      {
        title: "A full data: URL or just the raw string both work",
        paragraphs: [
          "Paste either a complete `data:image/png;base64,...` URL or just the bare Base64 characters on their own — if there's no `data:` prefix, the output defaults to PNG. Either way, the decoded bytes are checked against the actual file-format signatures for PNG, JPEG, GIF, and WebP before being handed back, so a string that's merely base64-shaped but isn't genuinely image data (garbled input, or plain text that happens to use only base64-alphabet characters) is rejected rather than silently turned into a broken, unopenable file.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Extracting an image from an API response** that returned it as a Base64 string instead of a file.",
            "**Recovering an image embedded in code** (a `data:` URL in CSS or HTML) as an actual file you can open or share.",
          ],
        },
      },
      {
        title: "The reverse tool",
        paragraphs: [
          "If you're starting from an image file and need the Base64 string instead, **Image to Base64** does the opposite conversion.",
        ],
      },
    ],
  },

  "color-picker": {
    heading: "Everything you need to know about picking colors from images",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Samples the exact color at a specific pixel coordinate in an uploaded image and returns it as HEX, RGB, and HSL values — useful when you need to match a color from a photo, logo, or screenshot precisely, rather than eyeballing it.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Matching a brand color** from a logo image when you don't have the original design file.",
            "**Recreating a color scheme** from a photo or screenshot for a design project.",
            "**Getting an exact value** instead of guessing at a close-enough color.",
          ],
        },
      },
      {
        title: "Once you have the value",
        paragraphs: [
          "Use **HEX to RGB** or **RGB to HEX** to convert the sampled color between formats for whatever tool or codebase you're working in.",
        ],
      },
      {
        title: "How to pick a color from an image",
        paragraphs: [
          "1. Upload your image. 2. Click the pixel you want, or type its coordinates. 3. Copy the HEX, RGB or HSL value.",
          "Flat graphics give stable values; JPEGs and photos vary from pixel to pixel. Next, [convert that HEX to RGB](/tools/hex-to-rgb), [turn RGB values into HEX](/tools/rgb-to-hex) or [generate matching shades](/tools/color-palette).",
        ],
      },
      {
        title: "Exact pixel, not an average",
        paragraphs: [
          "Anti-aliased edges return blended values, so pick a point well inside the shape.",
        ],
      },
    ],
  },

  "hex-to-rgb": {
    heading: "Everything you need to know about HEX and RGB color codes",
    sections: [
      {
        title: "What's the difference between HEX and RGB?",
        paragraphs: [
          "Both describe the exact same color — they're just different notations. HEX (like `#7c3aed`) packs red, green, and blue values into a six-digit code; RGB (like `rgb(124, 58, 237)`) writes them out as three separate numbers from 0–255. Which one you need depends entirely on what you're writing code for — some contexts expect one format specifically.",
        ],
      },
      {
        title: "Shorthand 3-digit HEX works too",
        paragraphs: [
          "A 3-digit shorthand like `#7af` is accepted as well as the full 6-digit form — each digit is doubled (`7af` becomes `77aaff`) before converting, the same expansion rule browsers themselves use, so you get the same RGB result either way.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Converting a design tool's color value** into the format your CSS or codebase expects.",
            "**Working with a color picked from an image** (via Color Picker) that came back in a format you need to convert.",
          ],
        },
      },
      {
        title: "Going the other direction",
        paragraphs: [
          "Need to convert RGB back to HEX instead? **RGB to HEX** does the reverse.",
        ],
      },
      {
        title: "Worked example",
        paragraphs: [
          "`#7c3aed` → R `7c` = 124, G `3a` = 58, B `ed` = 237 → `rgb(124, 58, 237)`, which is about `hsl(262, 83%, 58%)`.",
          "Shorthand `#7af` → `#77aaff` → `rgb(119, 170, 255)`.",
        ],
      },
      {
        title: "HEX or RGB — which one do you need?",
        paragraphs: [
          "CSS and design tokens usually use HEX. `rgba()` transparency and JavaScript canvas work need the RGB numbers.",
          "If you [picked a color from an image](/tools/color-picker), you can [convert RGB back to HEX](/tools/rgb-to-hex), [build matching shades](/tools/color-palette) or [blend two colors](/tools/gradient-generator).",
        ],
      },
    ],
  },

  "rgb-to-hex": {
    heading: "Everything you need to know about RGB and HEX color codes",
    sections: [
      {
        title: "What's the difference between RGB and HEX?",
        paragraphs: [
          "Both describe the exact same color in different notations. RGB (like `rgb(124, 58, 237)`) writes out red, green, and blue as three separate 0–255 numbers; HEX (like `#7c3aed`) packs the same three values into a compact six-digit code. Which one you need depends on what you're writing code for.",
        ],
      },
      {
        title: "Each value has to be a valid 0–255 number",
        paragraphs: [
          "Red, green, and blue each need to be a number from 0 to 255 — anything outside that range (or not a number at all) is rejected rather than silently clamped, since a value outside that range doesn't correspond to a real color channel intensity and clamping it would quietly give you a different color than what you typed.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Converting a color from a design spec or codebase** that uses RGB into the HEX format CSS most commonly uses.",
            "**Standardizing color values** across a project that mixes both notations.",
          ],
        },
      },
      {
        title: "Going the other direction",
        paragraphs: [
          "Need to convert HEX back to RGB instead? **HEX to RGB** does the reverse.",
        ],
      },
      {
        title: "Worked example",
        paragraphs: [
          "124 → `7c`, 58 → `3a`, 237 → `ed`, giving `#7c3aed`. Decimal values are rounded first.",
          "You can also [convert HEX to RGB](/tools/hex-to-rgb), [pick a color from an image](/tools/color-picker), [generate matching shades](/tools/color-palette) or [create a gradient](/tools/gradient-generator).",
        ],
      },
    ],
  },

  "image-metadata": {
    heading: "Everything you need to know about image metadata",
    sections: [
      {
        title: "What this actually shows you",
        paragraphs: [
          "This reads and displays an image's technical properties: format, pixel width and height, color space, channel count, whether it has an alpha (transparency) channel, the EXIF orientation flag, and DPI density. It's a read-only viewer — nothing about the file is changed or re-saved.",
        ],
      },
      {
        title: "This doesn't surface GPS coordinates or camera details",
        paragraphs: [
          "Some phone photos carry much more in their EXIF data than what's listed above — camera model, exposure settings, capture timestamp, and sometimes exact GPS coordinates. This viewer doesn't extract or display those specific fields, so don't treat an empty-looking result here as proof a photo is free of that information; it simply isn't in scope for what this tool reads out.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Confirming an image's exact dimensions and color space** before using it somewhere with specific requirements.",
            "**Checking the DPI density** embedded in an image meant for print.",
            "**Understanding why an image displays rotated** — the EXIF orientation flag it reports is often the reason.",
          ],
        },
      },
      {
        title: "Want metadata actually removed?",
        paragraphs: [
          "**Remove Image Metadata** strips a much broader set of embedded data on re-encode — EXIF, GPS, and the color (ICC) profile — even though this viewer doesn't individually list all of what gets removed. Use that tool directly if your goal is stripping a photo clean before sharing it, rather than reviewing it field by field first.",
        ],
      },
    ],
  },

  "image-metadata-remove": {
    heading: "Everything you need to know about removing image metadata",
    sections: [
      {
        title: "Why strip metadata before sharing a photo?",
        paragraphs: [
          "A photo's EXIF metadata can include the exact GPS coordinates of where it was taken, the camera model, and a timestamp — information most people don't intend to share publicly when they post a photo, but which stays embedded in the file unless it's explicitly removed.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Posting a photo publicly** without revealing where it was taken.",
            "**Sharing images professionally** where camera/device metadata isn't relevant to include.",
            "**General privacy hygiene** before uploading personal photos anywhere.",
          ],
        },
      },
      {
        title: "Check first, if you're curious",
        paragraphs: [
          "**Image Metadata Viewer** shows exactly what's embedded in a photo before you decide to strip it — useful if you want to see what you're actually removing.",
        ],
      },
    ],
  },

  "barcode-generator": {
    heading: "Everything you need to know about barcodes",
    sections: [
      {
        title: "What is a barcode?",
        paragraphs: [
          "A barcode encodes data — almost always a numeric product code — as a pattern of parallel lines of varying widths, readable by a laser or camera scanner. Unlike a QR code, a traditional barcode is one-dimensional and holds relatively little data, which is exactly enough for its main job: identifying a product.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Labeling products for retail** with a standard EAN-13 or UPC code.",
            "**Internal inventory tracking** using Code 128 or another format your warehouse system reads.",
          ],
        },
      },
      {
        title: "Barcode vs. QR code",
        paragraphs: [
          "A barcode holds a small amount of data (typically just a product number) in one dimension; a **QR code** holds dramatically more data (a full URL, WiFi credentials, a contact card) in two dimensions. Use a barcode specifically when you need a standard retail/inventory format like EAN-13, UPC, or Code 128 — use **QR Code Generator** for anything else.",
        ],
      },
    ],
  },

  // ─── Audio ───────────────────────────────────────────────────────────────

  "audio-converter": {
    heading: "Everything you need to know about audio formats",
    sections: [
      {
        title: "Why do audio formats even differ?",
        paragraphs: [
          "Audio formats trade off file size, quality, and compatibility differently. MP3 is universally supported and small but lossy (some audio detail is discarded); WAV is uncompressed and lossless but large; FLAC is lossless *and* compressed, a middle ground popular with audiophiles; OGG is an open, efficient lossy format used mainly in specific software and games.",
        ],
      },
      {
        title: "What this converts, and from what",
        paragraphs: [
          "Conversion runs through ffmpeg, a widely-used open-source audio/video engine, which can read essentially any audio format you'd realistically upload — so the input side is flexible even though the output is one of the four formats above (MP3, WAV, OGG, FLAC). MP3 output uses the LAME encoder and OGG uses Vorbis, both well-established, widely compatible encoders for those formats.",
        ],
      },
      {
        title: "Which format should you use?",
        table: {
          headers: ["Format", "Best for"],
          rows: [
            ["MP3", "General use — maximum compatibility, small files"],
            ["WAV", "Editing/production work, where quality loss at each step compounds"],
            ["FLAC", "Archiving music losslessly at a smaller size than WAV"],
            ["OGG", "Software or games that specifically expect it"],
          ],
        },
      },
    ],
  },

  "audio-watermark": {
    heading: "Everything you need to know about audio watermarking",
    sections: [
      {
        title: "What does watermarking audio actually do?",
        paragraphs: [
          "This mixes a short audio clip — a spoken tag, a tone, a brand mention — into your main track at a set volume, so preview or demo versions of your audio carry an audible mark that discourages unauthorized use of the full-quality file.",
        ],
      },
      {
        title: "The watermark clip loops for the whole track, not just once",
        paragraphs: [
          "Your watermark clip doesn't play just once at the start — it loops continuously underneath the entire main track for as long as the main track runs, mixed in at your chosen volume (defaulting to 35%). A short, few-second tag is enough; it repeats for the full duration rather than needing to be pre-stretched to match your track's length. The output is always exported as MP3, regardless of what format either input file was in.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Sharing preview tracks** with clients before a purchase or licensing agreement is finalized.",
            "**Protecting sample packs or stock audio** from being used before it's actually licensed.",
          ],
        },
      },
      {
        title: "Getting the volume right",
        paragraphs: [
          "Set the watermark volume high enough to be clearly audible throughout the track (defeating its purpose if it's too quiet), but not so loud it makes the preview unpleasant to actually listen to — somewhere in the middle is the usual target.",
        ],
      },
    ],
  },

  // ─── Design ──────────────────────────────────────────────────────────────

  "color-palette": {
    heading: "Everything you need to know about color palettes",
    sections: [
      {
        title: "What makes a color palette \"work\"?",
        paragraphs: [
          "A good palette is built around relationships between its colors. This generator builds one from a single base color by changing only the lightness, so every shade stays related to it.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Starting a new design or brand** without existing color guidelines.",
            "**Extending an existing brand color** into lighter and darker shades for a new section or campaign.",
            "**Building button states and backgrounds** that stay consistent with your main color.",
          ],
        },
      },
      {
        title: "Once you have a palette",
        paragraphs: [
          "Grab exact values with **HEX to RGB** for whatever format your CSS or design tool needs, and use **Gradient Generator** to build smooth transitions between two of your chosen colors.",
        ],
      },
      {
        title: "How to use the shades in a UI",
        paragraphs: [
          "Use the darkest shade for text and headings, the base color for primary buttons, the middle shades for hover and active states, and the lightest for backgrounds and cards. Check contrast before using a shade for text.",
        ],
      },
      {
        title: "Starting from a color you already have",
        paragraphs: [
          "[Pick it from a logo or screenshot](/tools/color-picker) first, then paste the HEX value here. You can also [convert HEX to RGB](/tools/hex-to-rgb), [create a gradient](/tools/gradient-generator) or read the [color palette guide](/blog/color-palette-guide).",
        ],
      },
    ],
  },

  "gradient-generator": {
    heading: "Everything you need to know about CSS gradients",
    sections: [
      {
        title: "What is a CSS gradient?",
        paragraphs: [
          "A gradient blends two or more colors smoothly across an element's background, without needing an image file — defined entirely in CSS, so it scales perfectly at any size and loads instantly.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Backgrounds and hero sections** that need visual depth without a heavy image file.",
            "**Buttons and cards** with a subtle color transition instead of a flat fill.",
            "**Overlays on top of photos**, to improve text readability without a solid block of color.",
          ],
        },
      },
      {
        title: "Linear vs. radial",
        paragraphs: [
          "A linear gradient blends colors along a straight line at an angle you choose; a radial gradient blends outward from a center point. Linear is the far more common default for backgrounds and buttons; radial suits spotlight or glow-style effects.",
        ],
      },
      {
        title: "A two-color blend, by design",
        paragraphs: [
          "This generates a gradient between exactly two colors — the simple, most common case, and the one that reliably looks good without careful color-stop placement. If you need a more elaborate multi-color gradient with custom stop positions, write that part of the CSS by hand starting from what this generates; the two-color output here is a solid base to build on.",
        ],
      },
    ],
  },

  "box-shadow": {
    heading: "Everything you need to know about CSS box shadows",
    sections: [
      {
        title: "What does box-shadow actually control?",
        paragraphs: [
          "A CSS box-shadow adds a shadow effect around an element's edges, controlled by horizontal/vertical offset, blur radius, spread, and color — the combination that gives an element the appearance of floating above the page, or being pressed into it.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Cards and modals** that need visual separation from the background.",
            "**Buttons** with a subtle depth effect on hover or press.",
            "**Focus states** for accessibility, drawing the eye to the active element.",
          ],
        },
      },
      {
        title: "Subtlety usually wins",
        paragraphs: [
          "A large, dark shadow reads as heavy-handed in most modern interfaces — a small offset with a soft blur and low opacity is the far more common look in current design systems.",
        ],
      },
      {
        title: "Inset shadows work the same way, turned inward",
        paragraphs: [
          "Toggle inset on and the identical offset/blur/spread/color values produce a shadow that appears carved into the element instead of cast behind it — the same tool covers both the \"floating\" and \"pressed-in\" look, just with that one setting flipped.",
        ],
      },
    ],
  },

  "button-generator": {
    heading: "Everything you need to know about CSS buttons",
    sections: [
      {
        title: "Why not just wing it by hand?",
        paragraphs: [
          "A polished button is more than a background color — padding, border-radius, hover/active states, and sometimes a shadow all need to work together consistently. Designing it visually and exporting the CSS is faster and more consistent than adjusting raw values by trial and error.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Prototyping a design system's button styles** before committing to code.",
            "**Getting a hover/active state that feels right** without guessing at CSS values repeatedly.",
          ],
        },
      },
      {
        title: "What this generates, specifically",
        paragraphs: [
          "The output is a default state plus a `:hover` state (background color, padding, border-radius, font size, and a smooth background-color transition) — one consistent, ready-to-use button style. It doesn't generate `:active` or `:disabled` states, so add those by hand in your stylesheet if your button needs them; the hover transition this produces is still a solid foundation to extend from.",
        ],
      },
      {
        title: "Don't forget the states",
        paragraphs: [
          "A button that only looks good in its default state is incomplete — hover, active (pressed), and disabled states all matter for a button that feels responsive to use, not just good in a static screenshot.",
        ],
      },
    ],
  },

  "animation-generator": {
    heading: "Everything you need to know about CSS animations",
    sections: [
      {
        title: "What is a CSS @keyframe animation?",
        paragraphs: [
          "@keyframes define how an element's styles change over the course of an animation — its position, opacity, size, or rotation at different points in time — letting the browser handle the smooth transition between those points without any JavaScript.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Loading spinners and skeleton states**, giving visual feedback while content loads.",
            "**Attention-drawing micro-interactions** — a subtle pulse, bounce, or fade on an important element.",
            "**Page transition effects** as content enters or leaves the viewport.",
          ],
        },
      },
      {
        title: "Six built-in motion presets",
        list: {
          items: [
            "**Fade** — opacity from 0 to 1.",
            "**Slide up / Slide in** — fades in while moving up (or in from the left) into place.",
            "**Bounce** — a quick up-and-back vertical bounce.",
            "**Spin** — a full 360° rotation.",
            "**Pulse** — a subtle scale up and back down.",
          ],
        },
      },
      {
        title: "Less is usually more",
        paragraphs: [
          "Fast, subtle animations (a couple hundred milliseconds) generally feel more polished than long, elaborate ones — an animation that draws attention to itself rather than to the content it's supporting has usually gone too far.",
        ],
      },
    ],
  },

  "grid-generator": {
    heading: "Everything you need to know about CSS Grid",
    sections: [
      {
        title: "What is CSS Grid for?",
        paragraphs: [
          "CSS Grid lays out elements in rows and columns simultaneously — the right tool when a layout needs true two-dimensional structure (a photo gallery, a dashboard, a page layout with a header/sidebar/content area), as opposed to a single row or column of items.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Page layouts** with a header, sidebar, and main content area.",
            "**Image or card galleries** that need consistent rows and columns.",
            "**Dashboard layouts** with multiple independent panels.",
          ],
        },
      },
      {
        title: "Grid vs. Flexbox",
        paragraphs: [
          "Grid handles two-dimensional layouts (rows *and* columns together); **Flexbox Generator** handles one-dimensional layouts (a single row or column that needs to distribute space among its items). Many real layouts use both — Grid for the overall page structure, Flexbox for aligning items within one section of it.",
        ],
      },
      {
        title: "Equal columns by default, custom track sizes if you need them",
        paragraphs: [
          "Set a column and row count and the default output splits the space evenly between them (`repeat(n, 1fr)`) — the common case. If you need uneven columns instead (a fixed-width sidebar next to a flexible main area, say), you can override that with your own explicit track-size list rather than being limited to equal splits.",
        ],
      },
    ],
  },

  "flexbox-generator": {
    heading: "Everything you need to know about Flexbox",
    sections: [
      {
        title: "What is Flexbox for?",
        paragraphs: [
          "Flexbox arranges items along a single row or column and distributes space between them — the right tool for aligning a navbar's links, centering content, or spacing out a row of buttons, where CSS Grid's two-dimensional layout would be more than you need.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Navigation bars**, spacing links evenly or pushing some to one side.",
            "**Centering content** vertically and horizontally without the old hacks that used to require.",
            "**Equal-width columns** that need to resize proportionally with the container.",
          ],
        },
      },
      {
        title: "Flexbox vs. Grid",
        paragraphs: [
          "Flexbox handles one-dimensional layouts (a single row or column); **Grid Generator** handles two-dimensional layouts (rows *and* columns together). If you're laying out an entire page structure, Grid is usually the better starting point; for aligning items within one section, Flexbox is usually simpler.",
        ],
      },
      {
        title: "The five properties this covers",
        list: {
          items: [
            "**Direction** — row, column, or either reversed.",
            "**Justify content** — how items space out along the main axis.",
            "**Align items** — how items line up on the cross axis.",
            "**Wrap** — whether items wrap onto new lines when they run out of room.",
            "**Gap** — consistent spacing between items without needing margin hacks.",
          ],
        },
      },
    ],
  },

  "svg-blob-generator": {
    heading: "Everything you need to know about SVG blob shapes",
    sections: [
      {
        title: "What is an SVG blob?",
        paragraphs: [
          "A blob is an organic, irregular shape — the soft, rounded background shapes common in modern web design, generated as scalable vector art rather than a fixed-size image, so it stays crisp at any size and loads instantly.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Decorative background shapes** behind hero sections or feature cards.",
            "**Softening a rigid, boxy layout** with an organic visual accent.",
            "**Avatar or image frames** with a non-standard, blob-shaped mask.",
          ],
        },
      },
      {
        title: "Randomize until one looks right",
        paragraphs: [
          "There's no \"correct\" blob shape — generating a few random variations and picking the one that fits your layout is the normal workflow, since the appeal is in the organic irregularity itself.",
        ],
      },
      {
        title: "How the shape is actually built",
        paragraphs: [
          "The generator places a set number of points (3 to 12 — this is the \"complexity\" setting) evenly around a circle, nudges each one randomly inward or outward, then connects them with smooth curves rather than straight lines — that curve-smoothing is what makes the result look organic instead of like a jagged, randomly-pointed star. Every blob is driven by a numeric seed: reuse the same seed and settings later and you get back the exact same shape, which is useful if you want to regenerate a blob you liked without having to save the SVG itself.",
        ],
      },
    ],
  },

  // ─── SEO ─────────────────────────────────────────────────────────────────

  "og-generator": {
    heading: "Everything you need to know about Open Graph tags",
    sections: [
      {
        title: "What are Open Graph tags?",
        paragraphs: [
          "Open Graph tags are meta tags (originally created by Facebook, now used across most social platforms) that control how a link looks when it's shared — the preview image, title, and description shown in the post, instead of whatever a platform guesses by scraping the page.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Every page you expect to be shared on social media** — without these tags, shares often show a broken or irrelevant preview.",
            "**Controlling the exact preview image**, rather than letting a platform pick the first image it finds on the page.",
          ],
        },
      },
      {
        title: "OG tags vs. Twitter Card tags",
        paragraphs: [
          "Most platforms (Facebook, LinkedIn, WhatsApp) read Open Graph tags directly; X/Twitter has its own separate **Twitter Card** tags, which fall back to Open Graph values if present but support a few Twitter-specific options — most sites include both.",
        ],
      },
    ],
  },

  "twitter-card": {
    heading: "Everything you need to know about Twitter Card tags",
    sections: [
      {
        title: "What is a Twitter Card?",
        paragraphs: [
          "A Twitter Card is the rich preview (image, title, description) X/Twitter shows when a link is posted, controlled by a specific set of meta tags separate from — but similar to — Open Graph tags used by other platforms.",
        ],
      },
      {
        title: "Four card types, not just two",
        paragraphs: [
          "Beyond the common **summary** (small thumbnail) and **summary_large_image** (full-width image) cards, there's also **app** (for promoting a mobile app directly) and **player** (for embedding video/audio playback in the timeline) — pick whichever matches what the shared page actually is.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Any page likely to be shared on X/Twitter**, to control exactly what preview shows up.",
            "**Choosing between a summary card** (small thumbnail) **and a large-image card**, depending on how visual the content is.",
          ],
        },
      },
      {
        title: "Twitter Card vs. Open Graph",
        paragraphs: [
          "X/Twitter will fall back to your **Open Graph** tags if dedicated Twitter Card tags aren't present, but adding both gives you explicit control over each platform's preview independently rather than relying on a fallback.",
        ],
      },
    ],
  },

  "canonical-url": {
    heading: "Everything you need to know about canonical URLs",
    sections: [
      {
        title: "What does a canonical tag do?",
        paragraphs: [
          "A canonical tag tells search engines which URL is the \"real\" one to index, when the same or very similar content is reachable at more than one address — common with URL parameters, http vs. https, www vs. non-www, or duplicate content across categories.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Product pages reachable via multiple URLs** (different filter/sort parameters showing the same items).",
            "**Content syndicated elsewhere**, pointing back to the original as the canonical source.",
            "**Preventing duplicate-content dilution** across near-identical pages.",
          ],
        },
      },
      {
        title: "Get it right — a wrong canonical actively hurts",
        paragraphs: [
          "A canonical tag pointing at the wrong URL tells search engines to ignore the page you're trying to rank in favor of a different one — double-check it points at the actual intended page, not a stale or unrelated URL left over from a template.",
        ],
      },
    ],
  },

  "schema-generator": {
    heading: "Everything you need to know about schema markup",
    sections: [
      {
        title: "What is schema markup?",
        paragraphs: [
          "Schema markup (usually written as JSON-LD) is structured data that tells search engines what a page actually *is* — an article, a product, a recipe, an FAQ — in a machine-readable format, which is what makes a search engine eligible to show a rich result (star ratings, an FAQ dropdown, a recipe card) instead of a plain blue link.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Product pages**, to potentially show price and rating directly in search results.",
            "**FAQ sections**, to potentially show an expandable Q&A directly in results.",
            "**Articles and recipes**, which have their own dedicated rich-result formats.",
          ],
        },
      },
      {
        title: "Eligible, not guaranteed",
        paragraphs: [
          "Correct schema markup makes a page *eligible* for a rich result — it doesn't guarantee Google will actually show one. It's also important the markup accurately reflects the page's visible content; marking up an FAQ that isn't actually shown on the page violates Google's guidelines.",
        ],
      },
    ],
  },

  "hreflang-generator": {
    heading: "Everything you need to know about hreflang tags",
    sections: [
      {
        title: "What does hreflang do?",
        paragraphs: [
          "hreflang tags tell search engines which language and regional version of a page to show to which searchers — so a French visitor gets pointed to your French page and a US visitor to your English one, instead of search engines guessing (or showing the wrong version to the wrong audience).",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Any site with multiple language versions** of the same content.",
            "**Regional variants of the same language** — US vs. UK English, for example, with different spelling or pricing.",
          ],
        },
      },
      {
        title: "Every version needs to reference every version",
        paragraphs: [
          "Each language variant's hreflang tags need to list all the other variants, including itself — a common mistake is only linking one direction, which search engines may not honor correctly.",
        ],
      },
      {
        title: "The x-default fallback",
        paragraphs: [
          "Alongside your specific language/region pairs, you can add one `x-default` entry pointing at whichever page should be shown to a visitor whose language doesn't match any of your listed variants — a language-picker page or your main default-locale version are the usual choices for it.",
        ],
      },
    ],
  },

  "http-header-checker": {
    heading: "Everything you need to know about HTTP headers",
    sections: [
      {
        title: "What are HTTP headers?",
        paragraphs: [
          "HTTP headers are metadata sent alongside a page's actual content — status codes, caching rules, security policies, server information — invisible in the browser itself but important for debugging performance, security, and SEO issues.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Debugging unexpected caching behavior** — a page not updating after a deploy is often a caching header issue.",
            "**Checking security headers** are actually being sent (HSTS, Content-Security-Policy, etc.).",
            "**Confirming a redirect or status code** is what you expect it to be.",
          ],
        },
      },
      {
        title: "A redirect shows its own headers, not the final page's",
        paragraphs: [
          "This checks exactly the URL you give it and doesn't automatically follow a redirect to see what's at the destination — so pointing it at a URL that 301s or 302s elsewhere shows you that redirect response's own headers (status 301/302, a `location` header) rather than the headers of the page it redirects to. That's useful in its own right for confirming a redirect is actually happening and where it points, but if you specifically need the destination's headers, check that URL directly.",
        ],
      },
      {
        title: "Related check: redirects specifically",
        paragraphs: [
          "If the specific thing you're debugging is a redirect chain rather than headers generally, **Redirect Checker** traces the full hop-by-hop path a URL takes.",
        ],
      },
    ],
  },

  "redirect-checker": {
    heading: "Everything you need to know about redirect chains",
    sections: [
      {
        title: "What is a redirect chain?",
        paragraphs: [
          "When a URL redirects to another URL, which redirects to yet another, that's a redirect chain — each hop adds latency, and a long chain can confuse both users and search engines about which URL is actually the final destination.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Auditing old links** after a site migration to make sure they resolve correctly, not through a long chain.",
            "**Debugging a slow-loading page** that might be hopping through multiple redirects before landing.",
            "**Verifying a 301 vs. 302 redirect** is actually the type you intended (301 for permanent, 302 for temporary).",
          ],
        },
      },
      {
        title: "Why chains matter for SEO",
        paragraphs: [
          "Each redirect hop dilutes link equity slightly and adds load time — a direct A→B redirect is always preferable to A→B→C→D, which is worth cleaning up whenever it's found.",
        ],
      },
      {
        title: "A hop limit, and what it protects against",
        paragraphs: [
          "The checker follows up to 10 redirect hops before stopping — plenty for any legitimate chain, and a safeguard against a redirect loop (A→B→A) that would otherwise never terminate. If you see a check stop at exactly 10 hops without reaching a final page, that's a strong signal something is actually looping rather than genuinely chaining that deep.",
        ],
      },
    ],
  },

  "keyword-density": {
    heading: "Everything you need to know about keyword density",
    sections: [
      {
        title: "What is keyword density, really?",
        paragraphs: [
          "Keyword density is simply how often a word or phrase appears relative to the total word count of a page. It was a much bigger ranking factor in early search engines than it is today — modern search engines focus far more on topical relevance and natural language than on hitting a specific keyword percentage.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Sanity-checking a draft** isn't accidentally over-repeating a phrase to the point of reading unnaturally (keyword stuffing).",
            "**Spotting an underused target keyword** that should probably appear a bit more given the topic.",
          ],
        },
      },
      {
        title: "There's no magic percentage",
        paragraphs: [
          "Don't chase a specific keyword density target — write naturally for the reader first, and use this as a sanity check rather than a goal to hit. Modern search engines penalize obvious keyword stuffing more than they reward density.",
        ],
      },
    ],
  },

  "word-counter": {
    heading: "Everything you need to know about word counting",
    sections: [
      {
        title: "What does this actually measure?",
        paragraphs: [
          "Beyond a simple word count, this also tracks characters, sentences, and estimated reading time — useful context whether you're hitting a strict word limit or just gauging how long a piece will take someone to read.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Meeting a word count requirement** — an essay, a job application, a content brief.",
            "**Estimating reading time** for a blog post or article before publishing.",
            "**Checking a meta description or title length** against character limits (see Meta Tag Generator's guidance on that).",
          ],
        },
      },
      {
        title: "How to count words, step by step",
        paragraphs: [
          "**1. Paste or type your text into the box.** There is no file upload on this page — you work directly with text in the box, whether you type it from scratch or paste a whole draft in from another document. Paste the full draft rather than a section of it, so the counts cover everything you will submit or publish.",
          "**2. Click \"Run\" to get the count.** The counts appear after you click \"Run\", and you can keep editing and re-run any time, so there is no need to finish the draft before you start checking it.",
          "**3. Review the word, character, sentence and paragraph counts together.** Do not look at the word count in isolation. The character counts — shown both with spaces and without — are the numbers that matter when a limit is set in characters rather than words, and the sentence and paragraph counts tell you about the shape of the piece.",
          "**4. Check the estimated reading time shown alongside the counts.** Reading time is calculated at roughly 200 words per minute, a common average adult silent-reading speed, so treat it as a useful estimate rather than an exact figure.",
        ],
      },
      {
        title: "Who uses a word counter — and what for",
        paragraphs: [
          "**Students and researchers working to a word limit.** An essay that must be \"between 1,500 and 2,000 words\" is really two limits at once, and being under by a hundred words is as much a problem as being over by a hundred. Checking the count as the draft grows — rather than only at the end — shows whether the argument needs another example or a tighter paragraph, while there is still time to fix it.",
          "**Writers and editors shaping a draft to a brief.** A brief often asks for a piece of a certain length, and a draft that comes in 300 words short usually needs more than padding: another section, a worked example, or a clearer conclusion. The sentence and paragraph counts help here too — if a draft is the right length but reads as one unbroken wall of text, the paragraph count is usually the giveaway.",
          "**Anyone trimming text to fit a character limit.** Some limits are set in characters, not words — a meta description, a title, a short bio, a form field. Because this tool shows the character count both with spaces and without, you can check your text against whichever version of the limit applies to you instead of guessing which one the form is counting.",
        ],
      },
      {
        title: "Why two word counters can give you different numbers",
        paragraphs: [
          "This tool counts words by splitting on whitespace: any run of spaces, tabs or line breaks separates one word from the next. A hyphenated word like \"well-known\" counts as a single word, and a standalone number like \"42\" counts as a word too — neither is split further. If you're matching a limit set by a different tool, compare the two on a short sample first, since not every word counter uses the same rule.",
          "Sentences are counted by splitting on periods, question marks and exclamation points, so abbreviations such as \"Dr.\" or \"e.g.\" can shift the count by one. Paragraphs are counted by blank lines, so a draft separated by single line breaks may count as one long paragraph — add a blank line between paragraphs and run again.",
        ],
      },
      {
        title: "How long should it be? A length guide",
        table: {
          headers: ["Content", "Typical target"],
          rows: [
            ["Essay / academic assignment", "1,500–2,000 words (check your own brief — this varies widely)"],
            ["Blog post (SEO-focused)", "1,000–1,500+ words, depending on topic depth"],
            ["Meta description", "120–155 characters — see the guide below"],
            ["Post on X / Twitter", "280 characters"],
          ],
        },
        paragraphs: [
          "For the meta description specifically — the snippet shown under a page's title in search results — see [How to Write a Meta Description That Gets Clicks](/blog/how-to-write-a-meta-description-that-gets-clicks) for the full character-limit breakdown and a formula for writing one that earns the click.",
        ],
      },
      {
        title: "Getting a clean count: a quick checklist",
        list: {
          items: [
            "**Count the final text, not a draft with notes in it.** Anything in the box gets counted — including a reminder to yourself or a line like \"add example here\". Strip out notes and placeholders before you run the count, or they will inflate it.",
            "**Paste the whole piece.** Headings, captions and quoted passages all count towards a word limit in most settings, so leaving them out gives you a number that flatters the draft and surprises you later.",
            "**Check both character counts.** If a limit is set in characters, check whether it includes spaces before you decide which of the two totals to use. When the limit does not say, the with-spaces total is the safer one to work to, since it is the larger of the two.",
            "**Re-run after every cut or addition.** A count taken before your last edit is a count of a draft that no longer exists. Make the final count the last thing you check before you submit or publish.",
          ],
        },
      },
    ],
  },

  "html-encode": {
    heading: "Everything you need to know about HTML entity encoding",
    sections: [
      {
        title: "What does HTML encoding solve?",
        paragraphs: [
          "Certain characters (`<`, `>`, `&`, quotes) have special meaning in HTML — typing them directly into content can break the page's markup or, worse, accidentally introduce a security vulnerability. Encoding converts them into safe entity codes (`&lt;`, `&amp;`, etc.) that display correctly without being interpreted as markup.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Displaying code snippets or markup examples** on a web page without them being rendered as actual HTML.",
            "**Safely inserting user-generated content** that might contain special characters.",
          ],
        },
      },
      {
        title: "Exactly five characters get encoded",
        paragraphs: [
          "Encoding targets the five characters that actually matter for HTML safety and display — `&`, `<`, `>`, `\"`, and `'` — converting each to its named entity. Everything else in your input, including accented letters and other Unicode characters, passes through unchanged; this isn't a full Unicode-to-entity converter.",
        ],
      },
      {
        title: "Decoding works the other way, and covers more ground",
        paragraphs: [
          "Decoding reverses those same five named entities back to their original characters, and also handles numeric entities generally (`&#39;`, `&#233;`, and so on) — so it can decode HTML-encoded text from other sources too, not just output this tool itself produced.",
        ],
      },
    ],
  },

  // ─── Writing ─────────────────────────────────────────────────────────────

  "case-converter": {
    heading: "Everything you need to know about text case conversion",
    sections: [
      {
        title: "What does this actually do?",
        paragraphs: [
          "Converts text between UPPERCASE, lowercase, Title Case, camelCase, and other casing conventions — a small but surprisingly common need whenever text needs to match a specific style convention it wasn't originally written in.",
        ],
      },
      {
        title: "The nine conversions available",
        list: {
          items: [
            "**UPPERCASE / lowercase** — every letter capitalized, or every letter lowercase.",
            "**Title Case** — the first letter of each word capitalized, the rest lowercase.",
            "**Sentence case** — only the very first letter of the whole text capitalized.",
            "**camelCase / PascalCase** — spaces removed and each word boundary capitalized, except the first word in camelCase.",
            "**snake_case / kebab-case / CONSTANT_CASE** — spaces become underscores, hyphens, or (for CONSTANT_CASE) underscores with every letter capitalized.",
          ],
        },
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Matching a coding convention** — camelCase for JavaScript variables, snake_case for Python, kebab-case for CSS classes and URL slugs, CONSTANT_CASE for constants.",
            "**Fixing text pasted from somewhere with the wrong casing** — a heading in all caps that needs to become Title Case.",
            "**Formatting a list consistently** after combining text from multiple sources.",
          ],
        },
      },
      {
        title: "A detail worth knowing: punctuation is stripped in code-style modes",
        paragraphs: [
          "snake_case, kebab-case, and CONSTANT_CASE don't just swap spaces for underscores or hyphens — anything that isn't a letter, digit, or the connecting character itself is removed outright. \"Q&A Session!\" becomes \"qa_session\" in snake_case, not \"q_a_session_\". That's the expected behavior for turning arbitrary text into a valid variable, filename, or CSS class name, but it means the original punctuation doesn't survive the trip.",
        ],
      },
    ],
  },

  "remove-duplicates": {
    heading: "Everything you need to know about removing duplicate lines",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Scans a block of text line by line and removes any exact duplicates, keeping only the first occurrence of each — a quick fix for lists that have accumulated repeats from being combined or edited over time. The tool also tells you how many lines were removed, so you can sanity-check that the result is what you expected.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Cleaning a combined list** — merging two spreadsheets' worth of email addresses or names that overlap.",
            "**Deduplicating a list of URLs or keywords** before further processing.",
            "**Tidying a log file or export** that accumulated repeated rows from being re-run or re-saved.",
          ],
        },
      },
      {
        title: "What counts as a duplicate",
        paragraphs: [
          "Matching is exact and case-sensitive: \"Apple\" and \"apple\" are treated as different lines and both kept, and a line with one extra trailing space is not considered a duplicate of an otherwise-identical line. If your list has near-duplicates that differ only in case or stray whitespace, run it through Remove Extra Spaces first (to normalize whitespace) — there's no case-insensitive mode for this tool specifically.",
        ],
      },
      {
        title: "Before you run it",
        list: {
          items: [
            "**Keep the first occurrence in mind** — if a later copy of a line has different surrounding context you wanted, it's discarded; only the first instance survives.",
            "**Order is otherwise preserved.** Lines aren't resorted — the surviving lines stay in their original order, just with repeats removed.",
          ],
        },
      },
    ],
  },

  "remove-spaces": {
    heading: "Everything you need to know about cleaning up whitespace",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Strips extra spaces, tabs, and blank lines from text — common after copying content from a PDF or another application, which often introduces inconsistent whitespace that's tedious to clean up by hand. Cleanup runs line by line: any run of spaces or tabs within a line collapses to a single space, leading and trailing whitespace on each line is trimmed, and lines that are empty after trimming are dropped entirely.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Cleaning text copied from a PDF**, which often adds irregular spacing between words or extra blank lines between paragraphs.",
            "**Tidying up code or data** before importing it somewhere that's sensitive to extra whitespace, like a CSV or config file.",
            "**Fixing pasted content from a chat app or email** before publishing it, where line breaks and spacing rarely survive the copy cleanly.",
          ],
        },
      },
      {
        title: "What this doesn't do",
        paragraphs: [
          "Because blank lines are removed completely rather than collapsed, this isn't the right tool if you need to keep paragraph breaks (a single blank line separating paragraphs) while only fixing the spacing within each line — it will merge every paragraph's lines together with no separator. If that's your case, clean up each paragraph separately, or re-add blank lines between paragraphs afterward.",
        ],
      },
    ],
  },

  "sort-text": {
    heading: "Everything you need to know about sorting text alphabetically",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Sorts the lines of a block of text alphabetically, A–Z or Z–A — a quick way to organize a list without opening a spreadsheet just for a sort operation. Blank lines are dropped from the result rather than sorted to the top or bottom, and sorting is case-insensitive by default unless you turn on case-sensitive comparison.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Alphabetizing a list of names** for a directory or reference document.",
            "**Organizing keywords or tags** for easier scanning before you paste them somewhere else.",
            "**Putting a CSS property list or a set of config keys in a consistent order** for easier diffing later.",
          ],
        },
      },
      {
        title: "Case-sensitive vs. case-insensitive sorting",
        paragraphs: [
          "With case sensitivity off (the default), \"apple\" and \"Apple\" sort next to each other based on the letters alone, ignoring capitalization — the ordering most people expect from an alphabetical sort. Turn case sensitivity on only if you specifically need uppercase letters to sort before lowercase ones (the standard behavior of a strict character-code sort, where every capital letter sorts before every lowercase letter).",
        ],
      },
    ],
  },

  "reverse-text": {
    heading: "Everything you need to know about reversing text",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Reverses text, word order, or line order — flipping the character sequence of a string, the order of words in a sentence, or the order of lines in a list, depending on which mode you choose.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Checking a palindrome** or working with reversed-text puzzles and wordplay.",
            "**Reversing line order** in a log file or list that's sorted the wrong way for what you need (oldest-first instead of newest-first, for example).",
            "**Reversing word order** to check a sentence reads the same, or for a specific text-manipulation task that needs it.",
          ],
        },
      },
      {
        title: "Why character reversal doesn't break emoji",
        paragraphs: [
          "A naive character reversal in JavaScript (splitting a string by individual UTF-16 code units) corrupts any character outside the basic range — emoji and many less-common symbols are actually a pair of UTF-16 units, and reversing those two halves independently turns the emoji into two broken, unrenderable characters instead of keeping it intact. This tool reverses by Unicode code point instead, so \"Hi 😀 there\" correctly reverses to \"ereht 😀 iH\" with the emoji preserved, not corrupted.",
        ],
      },
    ],
  },

  "username-generator": {
    heading: "Everything you need to know about generating usernames",
    sections: [
      {
        title: "What makes a good generated username?",
        paragraphs: [
          "A good username is available (not already taken on the platform you need it for), memorable enough to be usable, and — depending on the context — doesn't reveal identifying personal information the way a real name or birth year often does.",
        ],
      },
      {
        title: "How this generator builds names",
        paragraphs: [
          "Each username pairs a random adjective with a random noun (from a pool of 10 of each), optionally followed by a random 3-digit number from 100 to 999 if you want extra uniqueness. You can generate up to 50 at once, which is enough to scan through and pick whichever one sounds right, or to seed a batch of test accounts in one go.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Signing up for a new account** quickly without agonizing over a name.",
            "**Creating a pseudonymous identity** for privacy on a platform where you don't want to use your real name.",
            "**Generating test accounts** for development or QA work.",
          ],
        },
      },
      {
        title: "A note on uniqueness",
        paragraphs: [
          "With only 10 adjectives and 10 nouns, there are 100 possible adjective-noun combinations before the optional number suffix — fine for picking something that sounds good, but not a guarantee the exact name is unique on whatever platform you're signing up for. Add the number suffix, or check availability on the target platform directly, if you need a specific unique handle rather than just a starting point.",
        ],
      },
    ],
  },

  "slug-generator": {
    heading: "Everything you need to know about URL slugs",
    sections: [
      {
        title: "What is a URL slug?",
        paragraphs: [
          "A slug is the URL-friendly version of a title or phrase — lowercase, hyphens instead of spaces, no special characters — the part of a URL that comes after the domain, like `/how-to-compress-a-pdf` for a blog post titled \"How to Compress a PDF.\"",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Publishing a blog post or page** and needing a clean, readable URL instead of one with spaces or special characters.",
            "**Standardizing URLs** across a site that's had inconsistent slug formatting.",
          ],
        },
      },
      {
        title: "Why slugs matter for SEO",
        paragraphs: [
          "A clean, descriptive slug is both more readable for humans sharing a link and a minor positive signal for search engines, compared to a URL full of encoded spaces or random IDs.",
        ],
      },
      {
        title: "Accented characters are converted, not just dropped",
        paragraphs: [
          "A title like \"Café Menu — Déjà Vu\" doesn't lose the accented letters entirely — they're normalized to their closest plain-ASCII equivalent first (é becomes e, for example), then lowercased and hyphenated, so you get `cafe-menu-deja-vu` rather than those words getting mangled or dropped outright.",
        ],
      },
    ],
  },

  "word-to-html": {
    heading: "Everything you need to know about converting Word to HTML",
    sections: [
      {
        title: "What does this actually do?",
        paragraphs: [
          "Converts a Word document's content into clean HTML markup — extracting headings, paragraphs, lists, and formatting into web-ready tags, instead of the bloated, editor-specific markup Word itself produces when you try to paste content directly.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Publishing Word-authored content to a website or CMS** without carrying over Word's messy inline styles.",
            "**Reusing a document's content in an email template or blog post** that expects standard HTML.",
          ],
        },
      },
      {
        title: ".docx only — not the older .doc format",
        paragraphs: [
          "This reads the modern .docx format (a zip archive of XML, used by Word 2007 and every version since) — the legacy binary .doc format from older Word versions isn't supported. If you're starting from a .doc file, re-save it as .docx in Word first.",
        ],
      },
      {
        title: "A security detail worth knowing",
        paragraphs: [
          "Any hyperlink in the document is checked against a safe-scheme allowlist (http, https, mailto, tel, in-page anchors, relative paths) before it's carried into the output HTML — a link using an unsafe or unusual scheme is replaced rather than passed through as a live link. This matters if you're converting a .docx you received from someone else, since a malicious embedded link can't survive the conversion silently.",
        ],
      },
      {
        title: "Why not just copy-paste from Word?",
        paragraphs: [
          "Pasting directly from Word into most web editors drags along a huge amount of hidden, editor-specific markup — converting first produces much cleaner, more predictable HTML.",
        ],
      },
    ],
  },

  "resume-builder": {
    heading: "Everything you need to know about building a resume",
    sections: [
      {
        title: "What makes a resume effective?",
        paragraphs: [
          "A resume that gets read (by a human or an applicant tracking system) is scannable — clear section headings, consistent formatting, and specific, quantified achievements rather than vague responsibility descriptions. Structure matters as much as content.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Applying for a job** and needing a clean, professional layout without formatting fights in Word.",
            "**Updating an outdated resume** with current formatting conventions.",
          ],
        },
      },
      {
        title: "One tip that consistently helps",
        paragraphs: [
          "Quantify achievements where possible — \"increased signups 30%\" reads far stronger than \"responsible for marketing,\" and gives an interviewer something concrete to ask about.",
        ],
      },
      {
        title: "How to build your resume, step by step",
        paragraphs: [
          "**1. Start from the example JSON — do not start from a blank page.** The tool's input is a single JSON textarea, and its placeholder shows the exact shape it expects: name, title, email, and summary at the top, then an `experience` list, an `education` list, and a `skills` list. Replace the example values with your own, one field at a time, and leave the structure alone — the quotation marks, commas, and brackets mark where each field ends.",
          "**2. Fill in your experience as a list, one job per entry.** Each job is its own block inside the `experience` list, with a title, a company, dates, and a `bullets` list underneath it. Add as many jobs as you need and put your most recent job first. Under each job, write short, specific accomplishment statements.",
          "**3. Add your education and skills in the same way.** Each school is its own entry in the `education` list, with a degree, a school, and dates. Your skills go in the `skills` list as short items — the example uses \"Figma\", \"User Research\", and \"Prototyping\" — one skill per item, separated by commas.",
          "**4. Click Run, check the result, then download the PDF.** Clicking Run sends your details to the server, which generates the PDF and returns it to you; the page states your details are not stored. Download the PDF and read it through once: check the spelling of every name and date, and that the order of your jobs is the order you intended. If anything needs fixing, edit the JSON and click Run again — the PDF itself cannot be edited.",
        ],
      },
      {
        title: "Who uses this resume builder — and what for",
        paragraphs: [
          "**A first resume, or a first resume in years.** If you have never written a resume, the hardest part is usually not the content — it is the blank page and the formatting. Starting from the example JSON gives you a structure to fill in rather than a document to design: name and title at the top, summary next, then experience, education, and skills. For someone returning to work after time away, the same structure lays out a career that may not fit neatly into one job title, without fighting with margins in a word processor.",
          "**Tailoring one resume for each application.** The strongest applications are rarely the same document sent everywhere. Because the whole resume lives in one block of JSON, a tailored version means copying that block, changing the summary and the most relevant job's bullets to match the role, and clicking Run again.",
          "**Freelancers and contractors pulling a scattered career together.** Freelance work often means many short engagements, and a resume built from them can easily become a confusing list. Entering each engagement as its own experience entry — title, client or company, dates, and one or two bullets about what was delivered — turns scattered work into a readable sequence.",
        ],
      },
      {
        title: "Working with the single template: what to put where",
        paragraphs: [
          "This builder has one template, and that is a deliberate trade-off rather than a missing feature. The layout is a clean, standard resume format focused on readability: the same headings, the same order, and the same spacing every time. There are no visual templates to choose from, no colours or fonts to pick, and no layout to arrange — so you cannot accidentally produce a resume that looks creative but is hard to scan.",
          "That makes what you write matter more than how it looks. The **summary** is the first thing a reader sees after your name and title, so use it to say, in one or two sentences, what you do and what you are looking for — not to repeat your job history below. Under each job, the **bullets** do the real work: short, specific accomplishment statements work best, and quantified results read far stronger than vague responsibilities. \"Led redesign of core product\", the example bullet, is a start; adding what the redesign achieved would make it stronger still.",
          "Two things matter. First, the bullets are laid out exactly as entered, so a bullet that is too long, too vague, or misspelled will appear exactly that way in the PDF. Second, keep a copy of that JSON in a text file of your own: the tool does not store your details, so there is no saved draft to come back to.",
        ],
      },
      {
        title: "Before you download: a quick checklist",
        list: {
          items: [
            "**Read the JSON once, slowly.** Every quotation mark needs a closing one, every comma must be in place, and every list closed with a square bracket.",
            "**Check names, dates, and email character by character.** These are the details a reader will act on.",
            "**Put your most recent job first.** The template lays out the entries in the order you enter them.",
            "**Cut any bullet that says nothing specific.** If a bullet could describe anyone in the role, replace it with something only you could write — a result, a number, a project.",
            "**Save your JSON before you close the page.** The tool does not store your details, so the JSON in the input box is the only copy of your resume.",
            "**Open the downloaded PDF before you send it.** If something is wrong, fix the JSON and run it again.",
          ],
        },
      },
    ],
  },

  "unit-converter": {
    heading: "Everything you need to know about unit conversion",
    sections: [
      {
        title: "How to convert units, step by step",
        paragraphs: [
          "**1. Choose a category first.** Pick Length, Weight, Temperature, or Volume before you pick any units. The category decides which units appear in the two dropdowns, and a conversion only works between units in the same category — you cannot convert a length into a weight, or a temperature into a volume.",
          "**2. Pick the unit you are converting from, then the unit you are converting to.** Set the \"From\" dropdown to the unit your number is already in, and the \"To\" dropdown to the unit you want the answer in. Copy the unit exactly as it is written in your recipe or specification — the difference between a millimetre and a centimetre is a factor of ten, and it is the easiest mistake in this kind of conversion to make.",
          "**3. Type the value.** Enter your number in the \"From\" field. There is no convert button to press: the result updates instantly as you type, so you can try a few values in a row without starting over. The page starts with the value 1 already entered, which shows you the factor at a glance before you type your own number.",
          "**4. Read the result, and use the swap button if you need the reverse.** The main result appears in the \"To\" field. If you had the direction backwards — feet into metres rather than metres into feet — use the swap button to reverse the two units instead of retyping the number and reselecting both dropdowns. The value stays where it is; only the direction changes.",
        ],
      },
      {
        title: "Who converts units — and what for",
        paragraphs: [
          "**Cooking and baking with a recipe from another country.** A recipe written in grams and millilitres does not help much in a kitchen where the scales read in ounces, and a recipe in pounds and Fahrenheit needs the reverse treatment. Converting the weight and volume amounts before you start weighing anything is the difference between following the recipe and guessing at it, and converting the temperature the same way means the oven is set to the number the recipe actually intended.",
          "**Homework and coursework.** Length, weight, temperature, and volume conversions turn up constantly in school and college work, from science experiments to maths problems. Because the result updates as you type, it is easy to check a single step in a longer calculation — convert the measurement, write the answer down, and move on — rather than breaking off to work out the factor by hand and losing the thread of the problem.",
          "**Shopping, travel, and comparing specifications.** Product listings, travel guides, and manuals rarely all use the same units. A piece of furniture listed in centimetres, a room measured in feet, a suitcase limit given in kilograms, or a forecast in Fahrenheit all need the same small step before they can be compared with the numbers you already know. Converting first means the comparison is between two numbers in the same unit — the only comparison that tells you whether something will fit, weigh too much, or feel as warm as it sounds.",
        ],
      },
      {
        title: "Reading the full conversion table",
        paragraphs: [
          "The most useful part of this tool is not always the single answer in the \"To\" field. Underneath it, the page shows the full conversion table for the unit you started from: every other unit in the same category, with the value of one of your starting unit in each of them. Convert 1 metre, for example, and you see at a glance that it is 1,000 millimetres, 100 centimetres, 0.001 kilometres, 39.3701 inches, 3.2808 feet, 1.0936 yards, and 0.000621 miles.",
          "That table answers the question you often actually have, which is not \"what is this in feet?\" but \"which unit makes this number easiest to work with?\" A length of 0.000621 miles is hard to picture; the same length as 3.2808 feet is immediately usable. A very small length in metres becomes a readable number in millimetres, and a very large one becomes readable in kilometres. Scan the table, pick the unit that gives you a number in a comfortable range — roughly between 1 and 1,000, where possible — and use that one.",
          "The table is also a quick way to check a result. If an answer looks far too large or far too small, glance at the table: the factor between your two units is right there, and it is usually obvious whether the units were the wrong way round or a decimal point slipped. Because the conversion happens entirely in your browser, checking costs nothing — no page reload, no waiting, and nothing you typed is sent anywhere.",
        ],
      },
      {
        title: "Before you convert: a quick checklist",
        list: {
          items: [
            "**Check the category.** A number that looks like a weight belongs in Weight, not Volume. Pick the category first, then the units.",
            "**Copy the unit from the source.** If a listing says \"in\" and you convert as if it said \"ft\", the answer will be twelve times too large.",
            "**Use the table to pick a sensible unit.** If the answer is a long string of decimals or a tiny fraction, choose a unit that gives a cleaner number.",
            "**Remember temperature is different.** The other three categories multiply by a fixed factor, but temperature uses a formula — 0°C is not 0°F.",
            "**Swap, do not retype.** If the direction is backwards, the swap button reverses the units and keeps your value.",
          ],
        },
      },
    ],
  },

  "contract-builder": {
    heading: "Everything you need to know about contract templates",
    sections: [
      {
        title: "What this tool actually provides",
        paragraphs: [
          "Two specific templates — a mutual Non-Disclosure Agreement and a Freelance Services Agreement — each filled in with the names, dates, and terms you provide, with the standard clauses those two document types typically include. It's a faster starting point than writing one from scratch, not a substitute for legal review on anything high-stakes.",
        ],
      },
      {
        title: "What's in each template",
        list: {
          items: [
            "**Mutual NDA** — confidentiality obligation, a term length (defaulting to 24 months), standard exclusions (public, independently developed, or rightfully received information), and a governing-law clause.",
            "**Freelance Services Agreement** — scope of work, fees and payment terms, effective date, an independent-contractor clause, an ownership/deliverables clause, and governing law.",
          ],
        },
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Starting a freelance engagement** and needing a basic agreement quickly.",
            "**Sharing confidential information** and needing an NDA in place first.",
          ],
        },
      },
      {
        title: "A necessary caveat",
        paragraphs: [
          "Contract law varies by jurisdiction and situation — treat a generated template as a starting draft, and have an actual lawyer review anything involving significant money, IP, or legal risk before it's signed.",
        ],
      },
    ],
  },

  // ─── Calculators ─────────────────────────────────────────────────────────

  "bmi-calculator": {
    heading: "Everything you need to know about BMI",
    sections: [
      {
        title: "What is BMI?",
        paragraphs: [
          "Body Mass Index is weight divided by height squared — a quick, widely-used screening number that places you into a general category (underweight, normal, overweight, obese) based on population statistics.",
        ],
      },
      {
        title: "What BMI doesn't account for",
        paragraphs: [
          "BMI doesn't distinguish muscle from fat, so a very muscular person can show a \"high\" BMI despite low body fat, and it doesn't account for age, sex, or body composition. It's a useful general screening tool, not a diagnosis — talk to a healthcare provider for a fuller picture of your health, especially if your result surprises you.",
        ],
      },
      {
        title: "How to calculate your BMI, step by step",
        paragraphs: [
          "**1. Choose metric or imperial units.** Use the toggle above the form to pick the units you know your numbers in: metric (kilograms and centimetres) or imperial (pounds and inches). Pick the set you are surest about — a height you remember in centimetres but have to guess in inches will give you a worse result than the units you actually know.",
          "**2. Enter your weight and height.** Type your weight and your height into the two fields, then double-check them before you calculate. BMI is sensitive to height in particular: it divides by height squared, so a small error in height moves the result more than the same-sized error in weight.",
          "**3. Click \"Calculate BMI\" to see your result.** The result shows three things together: your BMI number, your category (underweight, normal, overweight, or obese), and the healthy weight range for your exact height.",
          "**4. Switch units any time to check the same figures.** Switch the toggle and the same figures are recalculated instantly, so you do not need to re-enter anything or convert the numbers yourself.",
        ],
      },
      {
        title: "Who uses a BMI calculator — and what for",
        paragraphs: [
          "**A quick general check before a health conversation.** Many people arrive at a routine appointment unsure of their BMI and want a rough sense of where they stand. A calculator gives them the number and its category in seconds, so the conversation can start from a shared figure rather than a guess. This is general information, not medical advice — the number is a starting point for a discussion with a qualified healthcare provider, not a conclusion on its own.",
          "**Keeping track as weight changes over time.** BMI is most useful as a comparison with your own earlier results: the same person, measured the same way, a few months apart. If your weight moves, recalculate with your current weight and the same height, and compare the new number with the old one — that shows direction and size of change rather than one snapshot.",
          "**Understanding the healthy weight range for your height.** A single target weight can feel arbitrary, so the range is often the more useful figure: it shows the span of weights that fall inside the normal BMI band (18.5 to 24.9) for your exact height, rather than one number to aim at.",
        ],
      },
      {
        title: "Reading your result: the number, the category, and the range",
        paragraphs: [
          "The BMI number itself comes from a simple formula. In metric units it is your weight in kilograms divided by your height in metres squared (kg / m²); in imperial units it is 703 times your weight in pounds divided by your height in inches squared (703 × lb / in²). Take the height and weight already filled in on the page — 65 kg and 170 cm. Convert the height to metres (1.70 m), square it (2.89), and divide: 65 ÷ 2.89 gives a BMI of about 22.5, inside the normal band of 18.5 to 24.9.",
          "The category is where that number lands against the WHO's standard adult thresholds: below 18.5 is underweight, 18.5–24.9 is normal weight, 25–29.9 is overweight, and 30 or above is obese. These are population thresholds, which is why the page describes BMI as a screening number based on population statistics rather than a personal diagnosis. The thresholds are sharp lines across a continuous scale, so a result of 24.9 and a result of 25.0 sit in different categories even though the underlying numbers are almost identical.",
          "That is where the third part of the result, the healthy weight range, earns its place. It is worked out by applying the normal-BMI boundaries — 18.5 and 24.9 — to your own height, giving you a weight range in kilograms or pounds rather than a single BMI number. Read all three parts together — number, category, and range — and the result says considerably more than any one of them alone.",
        ],
      },
      {
        title: "What to keep in mind before you act on a result",
        list: {
          items: [
            "**BMI does not measure body fat.** It is a ratio of weight to height, and it does not distinguish muscle from fat — so a very muscular person can show a \"high\" BMI despite low body fat. It also does not account for age, sex, or body composition. A result that surprises you is a reason to talk to a healthcare provider, not a conclusion on its own.",
            "**It is not designed for children.** Children are assessed on age-and-sex growth charts instead, so do not use this calculator's adult thresholds to judge a child's result.",
            "**A result near a boundary is still near the boundary.** A BMI of 25.1 is overweight by the definition, but it is far closer to the normal band than a BMI of 29.5. Do not let the category label hide how close to the line you are — the number and the healthy weight range tell you that.",
            "**Check your inputs before you worry about the output.** Height is squared in the formula, so a height entered a few centimetres out moves the result more than most people expect. If a result looks surprising, re-check the height and weight you entered before anything else.",
            "**Treat the result as general information.** This tool is not medical advice, and it cannot take your individual health into account. If you are considering acting on a result, speak to a doctor or another qualified health professional first.",
          ],
        },
      },
      {
        title: "Healthy weight range by height",
        paragraphs: [
          "The normal-BMI band (18.5–24.9) applied to a few common heights — the same calculation the tool runs for your exact height:",
        ],
        table: {
          headers: ["Height", "Normal-BMI weight range (kg)", "Normal-BMI weight range (lb)"],
          rows: [
            ["160 cm (5'3\")", "47.4–63.7 kg", "104–141 lb"],
            ["170 cm (5'7\")", "53.5–72.0 kg", "118–159 lb"],
            ["180 cm (5'11\")", "59.9–80.7 kg", "132–178 lb"],
          ],
        },
      },
    ],
  },

  "age-calculator": {
    heading: "Everything you need to know about calculating exact age",
    sections: [
      {
        title: "What does this actually calculate?",
        paragraphs: [
          "Calculates the precise time elapsed between a birth date and today (or any target date) — down to the exact years, months, and days, plus the total number of days elapsed, accounting correctly for varying month lengths and leap years, which manual date math easily gets wrong.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Verifying eligibility** for something with a precise age requirement, like a minimum age at a specific cutoff date.",
            "**Calculating age as of a specific past or future date**, not just today — useful for working out exactly how old someone was (or will be) on a particular event date.",
            "**Settling an exact age dispute or calculation** that needs to account for leap years correctly rather than a rough days ÷ 365 estimate.",
          ],
        },
      },
      {
        title: "How the years/months/days breakdown is worked out",
        paragraphs: [
          "Years, months and days are counted the way you'd count by hand on a calendar: whole years first, then whole months within the current year, then whatever days are left over — not simply the total days divided and rounded. When the day-of-month of the target date hasn't been reached yet in the current month, a month's worth of days is borrowed from the previous calendar month (correctly using that month's actual length, so borrowing from February gives 28 or 29 days, not a flat 30). The separate total-days figure, by contrast, is a straight count of calendar days between the two dates — useful when you want one plain number rather than the years/months/days breakdown.",
        ],
      },
    ],
  },

  "loan-calculator": {
    heading: "Everything you need to know about loan and EMI calculations",
    sections: [
      {
        title: "What does an EMI calculation actually show?",
        paragraphs: [
          "EMI (Equated Monthly Installment) is the fixed monthly payment on a loan, calculated from the principal, interest rate, and term — this calculator also breaks out the total interest you'll pay over the life of the loan, which is often far larger than people expect on longer terms.",
        ],
      },
      {
        title: "Why the interest rate matters more than it looks like it should",
        paragraphs: [
          "A small difference in interest rate compounds significantly over a multi-year loan term — comparing the total interest figure (not just the monthly payment) across different rate or term scenarios usually reveals a bigger gap than the headline rate difference suggests.",
        ],
      },
      {
        title: "Related calculation",
        paragraphs: [
          "For a home loan specifically, **Mortgage Calculator** covers the same math with mortgage-specific context.",
        ],
      },
      {
        title: "How to calculate your EMI, step by step",
        paragraphs: [
          "**1. Enter the loan amount.** This is the amount you borrow — the principal — not the total you will repay. Use the amount on your loan offer, or, if you are still deciding, the amount you actually need rather than the largest amount a lender might approve.",
          "**2. Enter the annual interest rate.** Enter the annual rate as a percentage, exactly as quoted on a loan offer. Do not convert it to a monthly rate yourself. Check the figure first, because a small change here can move the total interest a lot over a long term.",
          "**3. Enter the term in months.** The term must be in months, because interest accrues monthly and the calculation needs a whole number of months. If your term is given in years, multiply by 12: five years is 60 months, seven years is 84 months.",
          "**4. Run the calculator and review the schedule.** Click \"Run — Loan / EMI Calculator\" to see your fixed monthly EMI and total interest, then read the month-by-month schedule to see how much of each payment is principal and how much is interest. Adjust any value to compare scenarios, and compare total interest, not just the monthly payment.",
        ],
      },
      {
        title: "Who uses a loan EMI calculator — and what for",
        paragraphs: [
          "**Comparing personal loan offers.** Two lenders can quote the same amount with different rates and terms, and the monthly payments can look close while the total interest is far apart. Running each offer through the calculator shows the full cost of each in the same format, so you compare what you will repay in total, not just the monthly figure.",
          "**Checking a car loan before signing.** A longer car-loan term can make the monthly payment look comfortable while adding a large amount of interest over the extra years. Entering the amount, rate, and term in months shows both numbers at once, so you can see what the lower payment is costing you in total interest before you agree.",
          "**Planning a student loan or a large purchase.** For a student loan or any other fixed-rate installment loan, the calculator tests whether the monthly payment fits your budget over the whole term, not just the first few months. Try a shorter term, then a longer one, and watch the payment rise or fall as the total interest moves the other way.",
        ],
      },
      {
        title: "How your EMI is worked out",
        paragraphs: [
          "EMI stands for Equated Monthly Installment: the fixed amount you pay each month, combining principal and interest, that keeps every payment the same size over the loan's term. This calculator uses the standard reducing-balance EMI formula. \"Reducing balance\" is the key idea: interest each month is charged on the amount you still owe, not on the original loan amount, so the balance the interest is charged on falls with every payment.",
          "That is why the split inside each fixed payment changes, even though the payment itself does not. Early on, when the balance is highest, most of each payment is interest and only a small part reduces the principal. As the balance shrinks, less interest accrues, so more of the same fixed payment goes toward principal. The amortization schedule shows this shift payment by payment, and the payment stays fixed because the loan is fixed-rate: amount, rate, and term are all set at the start.",
        ],
      },
      {
        title: "Reading your results",
        paragraphs: [
          "The monthly EMI is the headline number — check it against your budget first, since it is the amount you must pay every month for the full term. But it is not the whole cost. The total interest is the second number to read, and often the more revealing one: the difference between what you borrowed and what you will have repaid by the end, which on a long term can be a large share of the total paid.",
          "The amortization schedule ties the two together. Each row is one monthly payment, split into its principal part and its interest part. Read the first few rows to see how much of your early payments is interest, then look for the point where the principal part overtakes the interest part. A shorter term raises the monthly payment but usually cuts total interest sharply; a longer term does the opposite. There is no universally right choice — it depends on what you can afford each month — but the calculator shows both sides of that trade-off in numbers.",
          "This tool gives general estimates for informational purposes only and isn't financial advice. Consult a qualified financial advisor or your lender before making financial decisions.",
        ],
      },
      {
        title: "A worked example",
        paragraphs: [
          "Borrow $10,000 at a 10% annual rate over 60 months (5 years), and the calculator returns an EMI of $212.47 a month. Over the full 60 payments that totals $12,748.20 — $2,748.20 of it interest, on top of the $10,000 you borrowed.",
        ],
      },
      {
        title: "Same loan, different terms",
        paragraphs: [
          "The term you choose changes the shape of that cost more than most people expect. Here's the same $10,000 at 10% across four terms:",
        ],
        table: {
          headers: ["Term", "Monthly EMI", "Total interest"],
          rows: [
            ["24 months", "$461.45", "$1,074.80"],
            ["36 months", "$322.67", "$1,616.12"],
            ["48 months", "$253.63", "$2,174.24"],
            ["60 months", "$212.47", "$2,748.20"],
          ],
        },
      },
      {
        title: "Shorter vs. longer term: the actual trade-off",
        paragraphs: [
          "Going from 24 to 60 months roughly cuts the monthly payment in half — but more than doubles the total interest paid, since the balance sits outstanding (and accruing interest) for over twice as long. Neither term is \"correct\": a shorter one minimizes total cost if the higher payment fits your budget, while a longer one frees up monthly cash flow at a real, calculable price. Run your own numbers both ways before choosing — the total-interest column, not the monthly payment, is where the actual cost of a longer term shows up.",
        ],
      },
    ],
  },

  "mortgage-calculator": {
    heading: "Everything you need to know about mortgage calculations",
    sections: [
      {
        title: "What does this calculate?",
        paragraphs: [
          "Estimates your monthly mortgage payment and total interest paid over the loan's life, based on the home price, down payment, interest rate, and term — the core numbers behind deciding what you can actually afford.",
        ],
      },
      {
        title: "What this doesn't include",
        paragraphs: [
          "This covers principal and interest — actual monthly housing costs typically also include property tax, homeowners insurance, and sometimes mortgage insurance or HOA fees, which can add a meaningful amount on top of the base payment shown here.",
        ],
      },
      {
        title: "A general loan calculation",
        paragraphs: [
          "For loan math outside the mortgage context specifically, **Loan / EMI Calculator** covers the same underlying formula.",
        ],
      },
      {
        title: "How to calculate your mortgage payment, step by step",
        paragraphs: [
          "**1. Enter the home price.** This is the price of the home, not the amount you will borrow — the calculator works out the loan amount from this price and your down payment. If you are comparing homes at different prices, run each price separately.",
          "**2. Enter your down payment as a percentage.** The field starts at 20%. A larger percentage means a smaller loan amount, since the loan amount is the home price minus the down payment. Enter the percentage you expect to put down, and try a higher or lower figure to see the difference.",
          "**3. Enter the annual interest rate and the term in years.** Enter the annual rate as a percentage, as quoted on a mortgage offer, and the term in years — the field starts at 30 years. Fractional years are accepted and converted to the nearest whole month internally, so there is no need to convert years to months yourself (unlike the Loan / EMI Calculator, which takes months).",
          "**4. Calculate, then review the schedule.** Click \"Calculate\" to see your monthly payment and total interest, then check the schedule for the principal-versus-interest split over time. The payment shown is principal and interest only: add property tax, homeowners insurance, and any mortgage insurance or HOA fees separately for your real total monthly cost.",
        ],
      },
      {
        title: "Who uses a mortgage calculator — and what for",
        paragraphs: [
          "**First-time buyers testing a price range.** A buyer who knows roughly what they can pay each month still has to work out which home prices that payment corresponds to. Trying several prices with the same down payment percentage, rate, and term shows the monthly payment for each, so the buyer can see which prices sit inside their budget — before tax and insurance are added on top.",
          "**Comparing a 15-year term with a 30-year term.** The same price and down payment can produce very different loans depending on the term. A 30-year term, the default here, usually gives a lower monthly payment but much more total interest, because interest accrues for twice as long. A 15-year term usually gives a higher payment but far less total interest.",
          "**Refinancing or re-checking an existing mortgage.** A homeowner weighing a new rate can enter the price, down payment percentage, rate, and term matching the new offer and compare the result with their current payment. The schedule shows how the principal and interest split changes as the balance falls, so they can see how much of each payment is reducing what they owe.",
        ],
      },
      {
        title: "How your mortgage payment is worked out",
        paragraphs: [
          "The first step is the loan amount, and it is what makes this a mortgage calculator rather than a general loan calculator. The loan amount is the home price minus the down payment. So with a 20% down payment — the default in the tool — the loan amount is the remaining 80% of the price, and the payment and total interest are calculated on that remaining amount, not on the full home price.",
          "From there, the calculation follows the same fixed-payment logic as a general loan: the loan amount, rate, and term in years together produce a single fixed monthly payment that repays the loan, with interest, over exactly that term. Interest is charged on the amount still owed, so early payments are mostly interest and later payments mostly principal. The payment stays the same; only its composition changes, as shown in the schedule.",
        ],
      },
      {
        title: "Reading your results",
        paragraphs: [
          "The monthly payment is the first number to read, and the first to check against your budget — but it is principal and interest only. Actual monthly housing costs typically also include property tax, homeowners insurance, and sometimes mortgage insurance or HOA fees, which the page notes can add a meaningful amount on top of the base payment shown here. Add those costs separately for your real total monthly cost.",
          "The total interest is the second number to read, and often the more revealing one: the difference between the loan amount and everything you will have repaid by the end of the term. Over a 30-year term it can be a very large sum, sometimes close to the amount borrowed. When you compare a 15-year term with a 30-year term, or two different rates, the total interest is usually where the gap is widest, even when the monthly payments look close.",
          "The amortization schedule ties the two together. Each entry shows one payment, split into its principal and interest parts. Read the first entries to see how much of your early payments is interest, then follow the schedule forward to see the principal share grow as the balance falls. That slow start is normal: in the early years of a long mortgage the balance falls slowly, and faster later.",
          "This tool gives general estimates for informational purposes only and isn't financial advice. Consult a qualified financial advisor or your lender before making financial decisions.",
        ],
      },
    ],
  },

  "gst-calculator": {
    heading: "Everything you need to know about GST and VAT calculations",
    sections: [
      {
        title: "Inclusive vs. exclusive — the distinction that trips people up",
        paragraphs: [
          "A tax-inclusive price already has GST/VAT built into the total; a tax-exclusive price has it added on top. Getting this backwards is the single most common mistake — always check which direction you actually need before reading the result.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Pricing a product or service**, deciding whether to quote inclusive or exclusive of tax.",
            "**Reverse-calculating the tax amount** from a total price that already includes it.",
          ],
        },
      },
      {
        title: "Rates vary — check your local requirement",
        paragraphs: [
          "GST/VAT rates and rules differ significantly by country and sometimes by product category — this calculator handles the math once you know your applicable rate, not the rate itself.",
        ],
      },
      {
        title: "The formula behind both directions",
        paragraphs: [
          "Adding tax (exclusive mode): tax = price × (rate ÷ 100), then total = price + tax. Removing tax from a total that already includes it (inclusive mode) works backward: base price = total ÷ (1 + rate ÷ 100), then the tax is simply the total minus that base price. Both results are rounded to two decimal places.",
        ],
      },
    ],
  },

  "profit-calculator": {
    heading: "Everything you need to know about profit margin",
    sections: [
      {
        title: "Margin vs. markup — a common mix-up",
        paragraphs: [
          "Margin is profit as a percentage of the *selling price*; markup is profit as a percentage of the *cost*. The same numbers produce different percentages depending on which one you calculate — a 50% markup is not the same as a 50% margin, which trips up pricing decisions more often than you'd expect.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Setting a price** that hits a target margin, working backward from cost.",
            "**Comparing profitability** across products with different cost structures.",
            "**Checking whether a discount still leaves an acceptable margin** before approving it.",
          ],
        },
      },
      {
        title: "A worked example",
        paragraphs: [
          "Sell something for $80 that cost you $50 to make or buy: profit is $30, margin is 37.5% ($30 ÷ $80), and markup is 60% ($30 ÷ $50). Same transaction, two genuinely different percentages — quoting \"60% margin\" when you mean 60% markup overstates how much of the sale price is actually profit.",
        ],
      },
    ],
  },

  "percentage-calculator": {
    heading: "Everything you need to know about percentage calculations",
    sections: [
      {
        title: "The three percentage questions people actually ask",
        list: {
          items: [
            "**What is X% of Y?** — e.g., what's 15% of $80.",
            "**X is what percent of Y?** — e.g., 12 out of 80 is what percent.",
            "**Percentage increase/decrease** — e.g., a price that went from $80 to $92, what's the percent change.",
          ],
        },
      },
      {
        title: "Why this comes up so often",
        paragraphs: [
          "Discounts, tips, tax, growth rates, and grade calculations all reduce to one of the three questions above — having a quick calculator for all three avoids re-deriving the formula each time.",
        ],
      },
      {
        title: "A note on percentage change specifically",
        paragraphs: [
          "Percentage change is calculated relative to the *starting* value, not the ending one — going from 80 to 92 is a +15% change, but going back from 92 to 80 is a −13.04% change, not −15%, since the base you're measuring against is different each direction. That asymmetry is why \"up 50%, then down 50%\" never actually returns to the original number.",
        ],
      },
    ],
  },

  "currency-converter": {
    heading: "Everything you need to know about currency conversion",
    sections: [
      {
        title: "What rates does this use?",
        paragraphs: [
          "Converts between major currencies using daily reference exchange rates from the European Central Bank — the same kind of reference rate financial institutions use as a baseline, updated once a day rather than fluctuating tick-by-tick like live trading rates.",
        ],
      },
      {
        title: "30 major currencies — not every currency in the world",
        paragraphs: [
          "The ECB publishes daily rates for 30 major currencies (USD, EUR, GBP, JPY, and other widely-traded currencies), and that's the limit of what this converts between — smaller, less-traded, or pegged currencies that the ECB doesn't publish a reference rate for aren't available here, since there's no free, reliable public rate source to pull them from.",
        ],
      },
      {
        title: "A note on real-world exchange rates",
        paragraphs: [
          "The rate you get here is a reference midpoint — an actual bank, card network, or currency exchange will apply their own margin on top, so the amount you actually receive or pay when exchanging money in practice will differ slightly from this calculation.",
        ],
      },
    ],
  },

  "timezone-calculator": {
    heading: "Everything you need to know about time zone conversion",
    sections: [
      {
        title: "Why this is trickier than it looks",
        paragraphs: [
          "Time zone offsets aren't fixed — daylight saving time shifts many (not all) regions by an hour for part of the year, and not every country observes it, or observes it on the same dates. A conversion that's correct in July can be wrong in January for the same two cities.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Scheduling a meeting** across time zones without a manual offset error.",
            "**Coordinating with a remote team or client** in a different region.",
            "**Working out what time a scheduled event lands at** for someone in another part of the world.",
          ],
        },
      },
      {
        title: "Why this uses zone names, not fixed offsets",
        paragraphs: [
          "Entering a city or region's IANA time zone name (like `America/New_York` or `Asia/Tokyo`) rather than a fixed UTC offset (like UTC-5) is what makes daylight saving handled correctly for the specific date you're converting — the name carries that region's actual daylight saving rules, so the same zone name correctly resolves to a different offset in July than in January.",
        ],
      },
    ],
  },

  "pregnancy-calculator": {
    heading: "Everything you need to know about pregnancy due date calculations",
    sections: [
      {
        title: "How a due date is typically estimated",
        paragraphs: [
          "The most common method estimates a due date as 280 days (40 weeks) from the first day of the last menstrual period — a standard convention used as a starting estimate, not a guarantee, since only a small percentage of births happen exactly on the calculated date.",
        ],
      },
      {
        title: "How the trimesters are divided",
        paragraphs: [
          "This tool marks the first trimester as weeks 0–12, the second as weeks 13–26, and the third from week 27 onward — a common way of splitting the 40 weeks, though you may see slightly different week cutoffs used elsewhere, since there's no single universal definition.",
        ],
      },
      {
        title: "An important note",
        paragraphs: [
          "This tool provides a general estimate for informational purposes — it isn't a substitute for guidance from a doctor or midwife, who can refine timing using an ultrasound and your specific medical history.",
        ],
      },
    ],
  },

  "calorie-calculator": {
    heading: "Everything you need to know about daily calorie needs",
    sections: [
      {
        title: "How daily calorie needs are estimated",
        paragraphs: [
          "This starts from your Basal Metabolic Rate (the energy your body uses at complete rest) and adjusts it based on your activity level, since someone doing manual labor or intense exercise burns significantly more than someone with a sedentary desk job at the exact same age, weight, and height.",
        ],
      },
      {
        title: "The five activity levels",
        table: {
          headers: ["Level", "Describes"],
          rows: [
            ["Sedentary", "Little or no regular exercise, mostly a desk job"],
            ["Light", "Light exercise 1–3 days a week"],
            ["Moderate", "Moderate exercise 3–5 days a week"],
            ["Active", "Hard exercise 6–7 days a week"],
            ["Very active", "Very hard exercise and a physically demanding job"],
          ],
        },
      },
      {
        title: "Reading the four extra numbers",
        paragraphs: [
          "Alongside your maintenance calories (what keeps your weight steady), the result also shows a mild and a standard deficit and surplus — maintenance minus or plus 250 and 500 calories a day. A 500-calorie daily deficit is the rough, widely-used estimate for roughly a pound of fat loss per week; the 250-calorie figures are the gentler, half-that version of the same math.",
        ],
      },
      {
        title: "An important note",
        paragraphs: [
          "This gives a general estimate based on standard formulas — individual metabolism varies, and anyone with specific health or weight-management goals should treat this as a starting reference point, not medical guidance.",
        ],
      },
      {
        title: "Related calculation",
        paragraphs: [
          "For just the base metabolic number this builds on, **BMR Calculator** covers that specifically.",
        ],
      },
    ],
  },

  "bmr-calculator": {
    heading: "Everything you need to know about BMR",
    sections: [
      {
        title: "What is BMR?",
        paragraphs: [
          "Basal Metabolic Rate is the number of calories your body burns at complete rest just to maintain basic functions — breathing, circulation, cell repair — before accounting for any activity at all.",
        ],
      },
      {
        title: "The formula behind the number",
        paragraphs: [
          "This uses the Mifflin-St Jeor equation: 10 × weight (kg) + 6.25 × height (cm) − 5 × age, with 5 added for men or 161 subtracted for women — widely regarded as more accurate for most people than the older Harris-Benedict equation it replaced.",
        ],
      },
      {
        title: "An important note",
        paragraphs: [
          "BMR is estimated from standard formulas based on age, sex, height, and weight — actual metabolism varies by individual (body composition and genetics both play a role the formula can't see), so treat this as a reference point rather than a precise measurement.",
        ],
      },
      {
        title: "Related calculation",
        paragraphs: [
          "To see your estimated *total* daily calorie need (BMR adjusted for activity level), use **Calorie Calculator**.",
        ],
      },
    ],
  },

  "fuel-calculator": {
    heading: "Everything you need to know about fuel cost calculations",
    sections: [
      {
        title: "What does this calculate?",
        paragraphs: [
          "Estimates the total fuel cost and consumption for a trip, based on distance, your vehicle's fuel efficiency, and the current fuel price — useful for budgeting a road trip or comparing the running cost of different vehicles. Alongside the total cost, it also works out cost per kilometer, which is the number that actually transfers to a different trip length.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Budgeting a road trip** before you leave.",
            "**Comparing running costs** between two vehicles with different fuel efficiency.",
            "**Deciding whether driving or another option is cheaper** for a specific trip, once you know the real fuel cost.",
          ],
        },
      },
      {
        title: "Getting an accurate fuel efficiency number",
        paragraphs: [
          "Your vehicle's manufacturer-stated efficiency is a lab figure — real-world efficiency is usually somewhat lower, and varies with driving style, terrain, and whether it's mostly highway or stop-and-go city driving. If you know your actual efficiency from past fill-ups (distance driven ÷ liters used), use that instead of the spec sheet number for a more realistic estimate.",
        ],
      },
    ],
  },

  "roi-calculator": {
    heading: "Everything you need to know about ROI",
    sections: [
      {
        title: "What does ROI actually measure?",
        paragraphs: [
          "Return on Investment expresses the profit from an investment as a percentage of what it cost — a standardized way to compare the profitability of different projects or campaigns, even when their absolute cost and return numbers are very different in scale.",
        ],
      },
      {
        title: "The formula behind the number",
        paragraphs: [
          "Net profit is simply what you gained minus what it cost; ROI is that net profit divided by the cost, expressed as a percentage. Put a gain of $1,200 against a cost of $1,000 and you get a net profit of $200 and an ROI of 20% — spend the same $1,000 and only get back $900, and ROI comes out negative (-10%), which is the calculation's way of flagging that the investment lost money rather than made it.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Comparing two marketing campaigns** with different budgets on equal footing.",
            "**Deciding whether a project paid for itself**, once all the costs and returns are tallied.",
          ],
        },
      },
      {
        title: "What ROI doesn't tell you",
        paragraphs: [
          "ROI alone doesn't account for *when* the return happened — a 20% return over one month is very different from a 20% return over three years, even though the ROI figure looks identical. Factor in the time period when comparing two ROI figures.",
        ],
      },
    ],
  },

  "mrr-calculator": {
    heading: "Everything you need to know about SaaS MRR",
    sections: [
      {
        title: "What is MRR?",
        paragraphs: [
          "Monthly Recurring Revenue normalizes all your subscription revenue — monthly, annual, or otherwise billed — into a consistent monthly figure, which is the standard way SaaS businesses track predictable revenue and growth over time.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Tracking growth month over month** in a way that's comparable regardless of billing cycle mix.",
            "**Reporting to investors or stakeholders**, who typically expect MRR/ARR as the standard SaaS metric.",
          ],
        },
      },
      {
        title: "MRR vs. ARR",
        paragraphs: [
          "ARR (Annual Recurring Revenue) is simply MRR × 12 — the same underlying number expressed on an annual basis, more commonly used for larger contracts or higher-level reporting.",
        ],
      },
      {
        title: "How this adds up your plans, and what net new MRR means",
        paragraphs: [
          "Enter each pricing plan's price and how many customers are on it; the calculator multiplies price by customer count for every plan and sums the results into your MRR. Separately, enter the MRR you gained from new customers this month and the MRR you lost from churned ones — net new MRR is just the difference between those two figures, the number that tells you whether you're actually growing month over month once churn is accounted for.",
        ],
      },
    ],
  },

  "meeting-cost": {
    heading: "Everything you need to know about meeting cost calculations",
    sections: [
      {
        title: "What does this actually calculate?",
        paragraphs: [
          "Multiplies the number of attendees, their average hourly salary, and the meeting's duration to estimate its real cost in paid time, plus a cost-per-minute figure — a number that's easy to underestimate when a meeting \"only\" takes an hour but involves eight people.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Making the case to shorten or cancel a recurring meeting** with a concrete number instead of a vague sense that it's \"a lot of meetings.\"",
            "**Deciding whether a meeting needs everyone invited**, or just the people directly affected by the decision.",
            "**Comparing a meeting's cost against what it actually resolved** — if the decision could've been an email, the cost makes that obvious.",
          ],
        },
      },
      {
        title: "Why this number is worth knowing",
        paragraphs: [
          "A recurring weekly meeting with a dozen attendees can cost more over a year than people expect once salary time is actually totaled up — a useful gut-check before defaulting to \"let's just get everyone in a room.\" A quick back-of-envelope approach: use each attendee's actual annual salary divided by roughly 2,000 working hours a year for a realistic average hourly figure, rather than guessing.",
        ],
      },
    ],
  },

  "zakat-calculator": {
    heading: "Everything you need to know about calculating Zakat",
    sections: [
      {
        title: "How this calculation works, step by step",
        list: {
          ordered: true,
          items: [
            "**Total your zakatable assets.** Add up cash and bank balances, the value of gold and silver you hold, investments, business assets, and any money owed to you that you expect to collect.",
            "**Subtract debts due now.** Short-term liabilities — money you owe that's due immediately, not a long-term mortgage — are subtracted from the total to get your net zakatable wealth.",
            "**Compare against the Nisab threshold.** If your net wealth meets or exceeds the Nisab value you entered, Zakat is due; if it's below, it isn't.",
            "**The amount due, if eligible, is 2.5% of net wealth** — a fixed rate applied to whatever your net zakatable wealth comes to.",
          ],
        },
      },
      {
        title: "Why you have to supply the Nisab value yourself",
        paragraphs: [
          "Nisab is traditionally defined as the value of 87.48g of gold or 612.36g of silver — but that's a weight, not a fixed currency amount, so it changes with the current gold or silver price and the currency you're calculating in. This tool has no live precious-metals price feed, so rather than build in a potentially stale or wrong number, it asks you to supply today's Nisab value in your own currency, which you can look up from a current gold/silver price or your local Islamic center.",
        ],
      },
      {
        title: "What typically counts as a zakatable asset",
        list: {
          items: [
            "**Cash and bank balances** — straightforward, held for any reason.",
            "**Gold and silver** — jewelry worn regularly is treated differently by some scholars than gold held purely as savings, so check guidance for your specific situation.",
            "**Business inventory and investments** — stock held for resale, shares, and similar holdings.",
            "**Receivables** — money others owe you that you genuinely expect to be repaid.",
          ],
        },
      },
      {
        title: "What this tool doesn't decide for you",
        paragraphs: [
          "This performs the standard asset-based arithmetic once you've told it what counts and what your Nisab is — it doesn't make rulings about which specific assets are zakatable for your school of thought, how to treat worn jewelry, or anything else requiring religious guidance. For questions specific to your situation, consult a qualified scholar; use this tool for the calculation once you know what numbers to put in.",
        ],
      },
    ],
  },

  // ─── Developer ───────────────────────────────────────────────────────────

  "json-minifier": {
    heading: "Everything you need to know about minifying JSON",
    sections: [
      {
        title: "What does minifying do?",
        paragraphs: [
          "Strips every unnecessary character — indentation, line breaks, extra spaces — from JSON, leaving the smallest possible valid representation of the same data. The content is identical; only the whitespace is gone.",
        ],
      },
      {
        title: "It validates along the way",
        paragraphs: [
          "Minifying works by actually parsing the JSON and re-serializing it without whitespace, not just stripping characters with find-and-replace — so invalid JSON gets rejected with a parse error instead of silently producing a broken, slightly-smaller version of the same invalid input. That also means JSON5 or JSONC-style input with comments or trailing commas won't minify; strict JSON doesn't support either.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Reducing payload size** for an API response or config file shipped to production.",
            "**Preparing JSON for embedding** somewhere space matters, like a URL query parameter.",
          ],
        },
      },
      {
        title: "Minifying vs. formatting",
        paragraphs: [
          "This is the opposite of **JSON Formatter**, which adds indentation back in for readability. Use minify for production/transport, format for reading and debugging.",
        ],
      },
    ],
  },

  "json-viewer": {
    heading: "Everything you need to know about exploring JSON as a tree",
    sections: [
      {
        title: "What does this do differently from a formatter?",
        paragraphs: [
          "Instead of printing indented text, this renders JSON as a collapsible tree — expand and collapse individual objects and arrays, which makes navigating a deeply nested API response far easier than scrolling through hundreds of lines of flat text.",
        ],
      },
      {
        title: "How the tree is laid out",
        paragraphs: [
          "Strings, numbers, booleans, and null are each color-coded by type so you can scan a large object visually instead of reading every value. Objects and arrays below the second level of nesting start collapsed, showing a quick \"Object(3)\" or \"Array(12)\" count so you know what's inside before you click to expand it — the first two levels open automatically so you see the overall shape right away.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Exploring a large, deeply-nested API response** without scrolling through everything at once.",
            "**Finding a specific field** buried several levels deep in a complex object.",
            "**Getting a quick read on a response's shape** — how many items are in an array, how many keys an object has — without counting manually.",
          ],
        },
      },
      {
        title: "If your JSON won't load",
        paragraphs: [
          "Everything runs in your browser using the same strict parser JavaScript itself uses, so if the input isn't valid JSON (a trailing comma, single quotes instead of double, an unquoted key) it shows the parser's own error message rather than a generic \"invalid\" notice — useful for locating exactly where the syntax breaks.",
        ],
      },
    ],
  },

  "xml-formatter": {
    heading: "Everything you need to know about formatting XML",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Reindents minified or single-line XML with proper nesting and line breaks, based on each tag's opening/closing pattern — turning a dense single-line document into something with visible structure.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Reading a config file or API response** delivered as compressed, single-line XML.",
            "**Reviewing a document's structure at a glance** before working with it further.",
            "**Reviewing a SOAP request/response or an RSS feed** that arrived as one dense line.",
          ],
        },
      },
      {
        title: "Formatting, not validating",
        paragraphs: [
          "This indents based on each tag's opening/closing pattern, matched heuristically rather than by parsing the document into a real XML tree — it doesn't check that every opening tag has a matching close or catch other structural errors. The indentation it produces can still help a malformed document stand out visually (nesting that looks obviously wrong once it's indented), but a clean-looking result isn't a guarantee the XML is actually well-formed. For that, validate it with your XML library or parser of choice.",
        ],
      },
    ],
  },

  "yaml-formatter": {
    heading: "Everything you need to know about formatting YAML",
    sections: [
      {
        title: "Why YAML formatting matters more than most formats",
        paragraphs: [
          "YAML uses indentation itself to define structure — unlike JSON's brackets, a single misplaced space can silently change what a YAML file means, or break it outright. A formatter/linter catches these indentation issues before they cause a confusing failure in whatever's consuming the file (commonly CI/CD configs, Kubernetes manifests, or Docker Compose files).",
        ],
      },
      {
        title: "This actually parses your YAML, unlike a regex-based formatter",
        paragraphs: [
          "Unlike this site's XML, HTML, or SQL formatters — which reformat by matching patterns in the text — this one parses the YAML into a real data structure first and re-serializes it with clean, consistent 2-space indentation. That means a genuinely broken YAML file (bad indentation, an unclosed quote, invalid syntax) gets rejected with a specific parse error telling you what's wrong, rather than silently reformatted around the mistake.",
        ],
      },
      {
        title: "Two things that don't survive the round trip",
        list: {
          items: [
            "**Comments are not preserved.** Parsing and re-serializing produces a clean structural copy of the data — any `#` comments in your original file are gone from the output.",
            "**YAML anchors and aliases are expanded, not kept.** A value referenced elsewhere in the file via `&anchor`/`*alias` syntax comes back as the full value repeated in place, not the original shorthand reference.",
          ],
        },
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Validating a CI/CD pipeline config** before pushing it, since a YAML indentation error often fails silently or confusingly.",
            "**Cleaning up inconsistent indentation** in a config file edited by multiple people.",
          ],
        },
      },
    ],
  },

  "csv-to-json": {
    heading: "Everything you need to know about converting CSV to JSON",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Converts spreadsheet-style CSV rows and columns into a JSON array of objects, using the header row as each object's field names — the standard shape most APIs and JavaScript code expect data in.",
        ],
      },
      {
        title: "How quoted fields and values are handled",
        paragraphs: [
          "A CSV field wrapped in double quotes (needed when a value itself contains a comma, a line break, or a quote character) is parsed correctly rather than split on the comma inside it — including a doubled `\"\"` inside a quoted field, which is the standard CSV way of writing a literal quote. Every value comes out as a string in the resulting JSON, even one that looks numeric, since CSV itself carries no type information to tell \"42\" apart from the text \"42.\"",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Feeding spreadsheet data into an API or script** that expects JSON, not CSV.",
            "**Prototyping with real data** exported from a spreadsheet tool.",
          ],
        },
      },
      {
        title: "Going the other direction",
        paragraphs: [
          "If you're starting from JSON and need a spreadsheet-friendly format instead, **JSON to CSV** does the reverse.",
        ],
      },
    ],
  },

  "json-to-csv": {
    heading: "Everything you need to know about converting JSON to CSV",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Converts a JSON array of objects into CSV rows and columns, using each object's fields as column headers — the format spreadsheets, and most non-technical stakeholders, actually expect to work with.",
        ],
      },
      {
        title: "How column headers are decided when objects differ",
        paragraphs: [
          "The header row is the full set of keys found across every object in the array, not just the first one — so if one entry has a field others don't, that field still gets its own column, and rows missing it just come out blank in that column rather than causing an error. Any value that itself contains a comma, quote, or line break gets properly quoted in the output, the same CSV-escaping convention spreadsheet software expects.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Exporting API data to a spreadsheet** for someone who doesn't work directly with JSON.",
            "**Preparing data for import** into a tool that only accepts CSV.",
          ],
        },
      },
      {
        title: "A note on nested data",
        paragraphs: [
          "CSV is fundamentally flat (rows and columns) — deeply nested JSON objects or arrays within a field don't have a clean CSV equivalent, so conversion works best on relatively flat JSON structures.",
        ],
      },
    ],
  },

  "sql-formatter": {
    heading: "Everything you need to know about formatting SQL",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Recognizes the major SQL clause keywords — SELECT, FROM, WHERE, GROUP BY, ORDER BY, HAVING, LIMIT, INSERT INTO, VALUES, UPDATE, SET, DELETE FROM, the JOIN variants (LEFT/RIGHT/INNER/OUTER), ON, AND, OR, UNION and UNION ALL — and puts each on its own line, turning a dense one-line query into something you can actually scan clause by clause.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Reviewing a query pulled from logs or a query builder**, which often comes out as one dense line.",
            "**Cleaning up a query before sharing it** in documentation or a code review.",
            "**Comparing two similar queries** side by side — clause-per-line makes the actual differences easier to spot.",
          ],
        },
      },
      {
        title: "What it won't do",
        paragraphs: [
          "This recognizes keywords by matching them in the text — it doesn't parse the query into a real SQL abstract syntax tree, so it won't catch a syntax error or tell you a query is invalid. A query with a typo in a keyword, or dialect-specific syntax outside the recognized list, still gets whatever keywords it does match broken onto new lines, with everything else left as-is.",
        ],
      },
    ],
  },

  "html-formatter": {
    heading: "Everything you need to know about formatting HTML",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Reindents HTML markup based on each tag's opening/closing pattern, making the document's nesting visible — which element is inside which — instead of a wall of tags with no visual hierarchy.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Reading minified HTML** pulled from a live page's source.",
            "**Cleaning up markup** exported from a design tool or CMS before further editing.",
            "**Checking a document's nesting at a glance** before editing it further.",
          ],
        },
      },
      {
        title: "A real limitation: void elements without a self-closing slash",
        paragraphs: [
          "The indenter expects every opening tag to eventually get a matching closing tag. HTML's void elements — `<br>`, `<img>`, `<input>`, `<hr>`, `<meta>`, `<link>` — never have one in standard HTML5 (unlike XML, where everything must close), and when they're written without a trailing `/>` the formatter can't tell them apart from a regular opening tag still waiting on its close. If your markup has these written as plain `<br>` rather than `<br />`, indentation can drift from that point on — write them self-closed first, or expect to double-check the output around them.",
        ],
      },
    ],
  },

  "css-formatter": {
    heading: "Everything you need to know about formatting CSS",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Reindents minified or inconsistently-formatted CSS with one property per line and one level of indent per brace depth — making a stylesheet actually readable and diffable, instead of a dense block of rules on a handful of lines. Nested at-rules like `@media` get their own indent level, same as a regular rule block.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Reading a minified stylesheet** pulled from a production site.",
            "**Standardizing formatting** across a CSS file edited by multiple people with different styles.",
            "**Reviewing a diff more easily** — one property per line makes a changed value obvious instead of buried in a dense block.",
          ],
        },
      },
    ],
  },

  "js-beautifier": {
    heading: "Everything you need to know about beautifying JavaScript",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Reformats minified or poorly-indented JavaScript by tracking brace and bracket depth and inserting consistent 2-space indentation and line breaks after statements — turning code that's technically valid but visually unreadable back into something you can actually follow and debug.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Reading minified production JavaScript** to debug an issue in a live site.",
            "**Reviewing code pulled from an obfuscated or bundled source** before you can understand what it does.",
            "**Reformatting a snippet copied from somewhere** that stripped the original indentation.",
          ],
        },
      },
      {
        title: "Beautifying isn't the same as de-obfuscating",
        paragraphs: [
          "This restores readable spacing and line breaks, but it doesn't rename single-letter minified variables back to meaningful names, or undo code that's been deliberately obfuscated (control-flow flattening, string encoding, and similar techniques) rather than just minified. For genuinely obfuscated code, expect readable-but-still-cryptic output — the structure becomes visible, the intent doesn't automatically become obvious.",
        ],
      },
    ],
  },

  "js-minifier": {
    heading: "Everything you need to know about minifying JavaScript",
    sections: [
      {
        title: "What does minifying actually do?",
        paragraphs: [
          "Strips whitespace and comments, and often shortens variable names, to produce the smallest functionally-identical version of the code — smaller files download and parse faster, which matters directly for page load performance.",
        ],
      },
      {
        title: "What this specific tool does and doesn't do",
        paragraphs: [
          "This strips both line (//) and block (/* */) comments and collapses surrounding whitespace, while staying string-aware — it tracks when it's inside a quoted string or template literal so it never mangles a `//` or `/*` that's actually part of a string's content rather than a real comment. What it doesn't do is shorten variable names or restructure the code the way a full build-tool minifier (Terser, esbuild) does — the output is the same code, just without the whitespace and comments, not a more aggressively compacted rewrite.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Shipping production JavaScript** where every kilobyte affects load time.",
            "**Quick one-off minification** without setting up a full build pipeline.",
          ],
        },
      },
      {
        title: "For everyday development, don't minify",
        paragraphs: [
          "Minified code is much harder to debug — keep it readable during development and minify only the final production build, ideally through your actual build tool rather than manually.",
        ],
      },
    ],
  },

  "css-minifier": {
    heading: "Everything you need to know about minifying CSS",
    sections: [
      {
        title: "What does minifying do?",
        paragraphs: [
          "Strips comments, then collapses the whitespace around braces, colons, semicolons and commas, and drops a rule block's final semicolon — producing the smallest functionally-identical file. It's a direct, if modest, page-load performance win since browsers download and parse CSS before they can start rendering the page.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Shipping production CSS** without a full build pipeline already handling it.",
            "**Quick size comparisons** before and after minification.",
            "**Checking what a third-party minifier actually did** to a stylesheet you didn't write.",
          ],
        },
      },
      {
        title: "Minifying vs. formatting",
        paragraphs: [
          "This is the opposite operation to **CSS Formatter** — minify for production and transport, format for reading and editing. Run a minified file through the formatter first if you need to actually read or modify it.",
        ],
      },
    ],
  },

  "html-minifier": {
    heading: "Everything you need to know about minifying HTML",
    sections: [
      {
        title: "What does minifying do?",
        paragraphs: [
          "Strips HTML comments and collapses whitespace between tags, reducing the size of the initial document a browser downloads — a smaller effect than minifying JS/CSS typically produces, since most of a page's weight usually sits in scripts, styles and images rather than the markup itself, but still a small, real improvement for page load.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Shipping a static HTML page** without a build tool already minifying it.",
            "**Reducing bandwidth** for a high-traffic static page.",
            "**Stripping leftover development comments** before publishing a page.",
          ],
        },
      },
      {
        title: "What's left untouched",
        paragraphs: [
          "Attribute values, inline scripts and inline styles aren't rewritten — only the whitespace between tags and HTML comments are affected. If a large share of your page's size is in an inline `<script>` or `<style>` block, minify that content with JS Minifier or CSS Minifier separately for the full effect.",
        ],
      },
    ],
  },

  "markdown-preview": {
    heading: "Everything you need to know about previewing Markdown",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Renders Markdown as formatted HTML in real time as you type — so you can see exactly how headings, bold/italic text, inline code, links and lists will actually look before publishing, rather than mentally parsing raw Markdown syntax.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Writing documentation or a README** and checking formatting before committing it.",
            "**Drafting content for a platform that renders Markdown**, to catch formatting mistakes early.",
            "**Checking a link or piece of emphasis actually renders** the way you intended before you publish.",
          ],
        },
      },
      {
        title: "What's covered",
        paragraphs: [
          "Headings, **bold**, *italic*, `inline code`, links and bullet lists render live. Less common Markdown — tables, fenced code blocks, numbered lists, blockquotes — isn't part of what this preview renders, so check those elements in the platform you're actually publishing to rather than assuming this preview covers every case.",
        ],
      },
    ],
  },

  "markdown-convert": {
    heading: "Everything you need to know about converting Markdown to HTML",
    sections: [
      {
        title: "What does this do?",
        paragraphs: [
          "Converts Markdown into HTML — covering headings, bold and italic text, inline code, links and bullet lists — so you can take writing authored in Markdown and get usable markup out, without reaching for a full static-site generator just to convert one document.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Publishing Markdown-authored content** somewhere that expects HTML, like a CMS field or a hand-built page.",
            "**Embedding formatted text** in an email template or app that renders HTML but not Markdown directly.",
            "**Converting notes or documentation** written in Markdown into something you can paste into a rich-text editor.",
          ],
        },
      },
      {
        title: "A security detail worth knowing",
        paragraphs: [
          "Every link's destination is checked against an allowlist of safe URL schemes (http, https, mailto, tel, in-page anchors, and relative paths) before it's placed in the output — a link written with an unsafe or malformed scheme is replaced with a harmless `#` rather than passed through as-is. This matters if you're converting Markdown from an untrusted source and pasting the HTML somewhere else, since it closes off one way a malicious link could otherwise end up live in your output.",
        ],
      },
    ],
  },

  "regex-tester": {
    heading: "Everything you need to know about testing regular expressions",
    sections: [
      {
        title: "Why test a regex before using it in code?",
        paragraphs: [
          "A regular expression that looks right can still fail on edge cases — an unescaped special character, a greedy quantifier matching more than intended, or a pattern that works on your one test string but breaks on a slightly different real one. Testing against multiple sample inputs live, before it's buried in code, catches this early.",
        ],
      },
      {
        title: "Real JavaScript regex semantics, with every match shown",
        paragraphs: [
          "This runs your pattern through JavaScript's own native RegExp engine with all six standard flags available (g, i, m, s, u, y) — so what matches here is exactly what would match in actual JS code, not an approximation from a different regex dialect. Every match is listed with its position in the string and its captured groups, not just whether a match was found at all.",
        ],
      },
      {
        title: "Protected against a runaway pattern",
        paragraphs: [
          "Certain regex patterns (nested quantifiers like `(a+)+` against a long input being the classic example) can trigger catastrophic backtracking — exponential time that would otherwise hang the match indefinitely. This tool caps any single match attempt at one second and reports a clear timeout message instead of hanging, so a bad pattern fails fast rather than silently stalling.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Building a validation pattern** (email, phone number, custom format) and confirming it matches what it should — and rejects what it shouldn't.",
            "**Debugging why a regex isn't matching** as expected in existing code.",
            "**Understanding a regex someone else wrote**, by testing it against your own sample inputs.",
          ],
        },
      },
    ],
  },

  "uuid-generator": {
    heading: "Everything you need to know about UUIDs",
    sections: [
      {
        title: "What is a UUID?",
        paragraphs: [
          "A UUID (Universally Unique Identifier) is a 128-bit value, conventionally written as a string like `550e8400-e29b-41d4-a716-446655440000`, designed so that generating one independently on different machines produces an effectively-guaranteed-unique value — no central coordination or database lookup required.",
        ],
      },
      {
        title: "v1 vs. v4 — which should you use?",
        table: {
          headers: ["Version", "How it's generated"],
          rows: [
            ["v1", "Based on timestamp and (historically) network address — can leak generation time/machine"],
            ["v4", "Fully random — the standard default choice for most applications today"],
          ],
        },
      },
      {
        title: "This generates v4, in bulk",
        paragraphs: [
          "Every UUID this produces is version 4 — fully random, generated with the browser/runtime's native cryptographic random number generator rather than a hand-rolled random function, so the randomness is actually suitable for IDs that need to be unpredictable, not just unique. Generate up to 1,000 at once if you need a batch for seeding test data or a bulk import.",
        ],
      },
      {
        title: "When you actually need this",
        paragraphs: [
          "Database primary keys, session identifiers, and idempotency keys are the most common uses — anywhere you need a unique ID without a database round-trip to check for collisions.",
        ],
      },
    ],
  },

  "hash-generator": {
    heading: "Everything you need to know about hashing",
    sections: [
      {
        title: "What is a hash, and what is it for?",
        paragraphs: [
          "A hash function takes any input and produces a fixed-length string — the same input always produces the same hash, but you can't reverse a hash back into the original input. That one-way property is exactly what makes hashes useful for verifying data integrity or storing passwords without keeping the actual password.",
        ],
      },
      {
        title: "Which algorithm should you use?",
        table: {
          headers: ["Algorithm", "Guidance"],
          rows: [
            ["MD5", "Broken for security use — fine only for quick non-security checksums"],
            ["SHA-1", "Also considered weak for security purposes today"],
            ["SHA-256", "The current standard choice for most integrity/security needs"],
            ["SHA-512", "Similar to SHA-256 with a longer output, used where that's specifically required"],
          ],
        },
      },
      {
        title: "A note on passwords specifically",
        paragraphs: [
          "Never hash passwords with a plain hash function like these for storage — proper password storage uses a dedicated, deliberately slow algorithm (bcrypt, Argon2, scrypt) designed to resist brute-force attacks, which general-purpose hash functions are not.",
        ],
      },
    ],
  },

  "jwt-decoder": {
    heading: "Everything you need to know about JWTs",
    sections: [
      {
        title: "What's actually inside a JWT?",
        paragraphs: [
          "A JWT (JSON Web Token) has three parts separated by dots: a header, a payload, and a signature. The header and payload are just Base64-encoded JSON — readable by anyone, not encrypted — while the signature is what actually proves the token wasn't tampered with, verifiable only with the secret key that created it.",
        ],
      },
      {
        title: "Why decoding doesn't need the secret",
        paragraphs: [
          "Since the header and payload are only encoded (not encrypted), decoding and reading them requires no secret at all — the secret is only needed to *verify* the signature is valid, which is a separate step this tool doesn't perform.",
        ],
      },
      {
        title: "A security note",
        paragraphs: [
          "Never paste a JWT containing real, live session data from a production system into any third-party tool — decode test tokens or redact sensitive claims first, since the *contents* are fully readable by anyone who has the token string.",
        ],
      },
    ],
  },

  "jwt-encoder": {
    heading: "Everything you need to know about creating JWTs",
    sections: [
      {
        title: "What does encoding a JWT involve?",
        paragraphs: [
          "Building a JWT means assembling a header and payload, then signing the combination with a secret key — that signature is what lets a server later verify the token wasn't altered after it was issued.",
        ],
      },
      {
        title: "This signs with HS256 specifically",
        paragraphs: [
          "The signature uses HMAC-SHA256 (HS256) — the common symmetric-secret JWT algorithm, where the same secret string both signs and verifies the token. If the API you're testing expects an asymmetric algorithm like RS256 (a public/private key pair rather than a shared secret), a token signed here won't validate against it; HS256 is what this tool produces. The issued-at time is added automatically, and an expiration claim is added too if you provide how many seconds from now it should expire.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Testing an API that requires a JWT**, without spinning up your actual auth service.",
            "**Understanding how a specific token was constructed**, by building one yourself with known values.",
          ],
        },
      },
      {
        title: "A security note",
        paragraphs: [
          "Never use a real production signing secret in a third-party tool — use a throwaway test secret, since anyone with the actual signing secret can forge valid tokens for your real system.",
        ],
      },
    ],
  },

  "base64-encoder": {
    heading: "Everything you need to know about Base64 encoding",
    sections: [
      {
        title: "What is Base64, and why does it exist?",
        paragraphs: [
          "Base64 converts binary or text data into a plain ASCII string using only letters, numbers, and a couple of symbols — a format that survives being passed through systems (like older email protocols, or JSON) that expect plain text and might otherwise corrupt raw binary data.",
        ],
      },
      {
        title: "A common misunderstanding",
        paragraphs: [
          "Base64 is encoding, not encryption — anyone can decode it instantly with no key or password required. Don't use it to protect sensitive information; use it purely for safe transport through text-only systems.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Embedding binary data in JSON or a URL**, which can't safely carry raw binary.",
            "**Decoding a Base64 string** you've received to see what it actually contains.",
          ],
        },
      },
      {
        title: "Decoding is checked before it runs",
        paragraphs: [
          "A string of letters and numbers can coincidentally use only valid Base64-alphabet characters without actually being Base64 — so decoding here first checks the input is a properly-formed Base64 string (right character set, correct length and padding) and reports it as invalid rather than silently returning garbled, meaningless text for an input that was never really encoded data in the first place.",
        ],
      },
    ],
  },

  "url-encoder": {
    heading: "Everything you need to know about URL encoding",
    sections: [
      {
        title: "Why does URL encoding exist?",
        paragraphs: [
          "URLs can only safely contain a limited set of characters — spaces, symbols, and non-ASCII characters need to be encoded as `%`-prefixed codes (a space becomes `%20`) so the URL remains valid and unambiguous wherever it's used.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Building a URL with a query parameter** that contains spaces or special characters.",
            "**Decoding a URL** to see what a percent-encoded parameter actually says.",
            "**Debugging a link that isn't working** because a reserved character (like `&` or `?`) inside a parameter value is being read as part of the URL's own structure instead of data.",
          ],
        },
      },
      {
        title: "Full encoding vs. standard encoding — which to use",
        paragraphs: [
          "Standard encoding leaves characters that give a URL its structure — `/`, `:`, `?`, `&`, `=`, `#` — untouched, so it's the right choice for encoding a whole URL you want to stay a valid, navigable link. Full encoding escapes virtually everything, including those structural characters, which is what you want for a single value being inserted into a query parameter or path segment — anywhere that value itself might contain a `&` or `/` that would otherwise be misread as part of the URL's structure rather than your data.",
        ],
      },
    ],
  },

  "lorem-ipsum": {
    heading: "Everything you need to know about Lorem Ipsum placeholder text",
    sections: [
      {
        title: "Why use meaningless placeholder text at all?",
        paragraphs: [
          "Lorem Ipsum's scrambled Latin looks like natural text at a glance — filling a layout with real-looking paragraph and word lengths, without a reviewer getting distracted reading (or judging) placeholder content as if it were the actual copy.",
        ],
      },
      {
        title: "Generate by words, sentences, or paragraphs",
        paragraphs: [
          "Choose whichever unit matches what you're mocking up: words for a short label or button, sentences for a snippet of body copy, paragraphs for a full block of placeholder text. Sentence and paragraph lengths vary a little from one to the next, the way real prose does, rather than every sentence coming out identically long.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Mocking up a design or layout** before real content is ready.",
            "**Testing how a template handles varying text lengths** — headlines, short paragraphs, long paragraphs.",
            "**Filling a CMS or email template during development** so you can see spacing and typography with something other than empty fields.",
          ],
        },
      },
    ],
  },

  "diff-checker": {
    heading: "Everything you need to know about comparing text with a diff",
    sections: [
      {
        title: "What does a diff actually show?",
        paragraphs: [
          "A diff compares two versions of text and highlights exactly what changed — additions, deletions, and modifications — instead of you having to read both versions side by side and spot the differences manually.",
        ],
      },
      {
        title: "How the comparison works",
        paragraphs: [
          "The comparison runs line by line, finding the longest run of lines the two versions have in common and marking everything else as added or removed around that shared backbone — the same underlying approach source control tools like Git use to produce a readable diff rather than a line-by-line \"these don't match\" report. It's a line-level diff, not word-level: if a single word changes in an otherwise-identical long line, the whole line shows as changed rather than just that word being highlighted.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Comparing two drafts** of a document to see what actually changed between them.",
            "**Reviewing a config file change** before applying it, to spot unintended edits.",
            "**Checking two code snippets** for subtle differences that are easy to miss by eye.",
          ],
        },
      },
    ],
  },

  "cron-generator": {
    heading: "Everything you need to know about cron expressions",
    sections: [
      {
        title: "What is a cron expression?",
        paragraphs: [
          "A cron expression is a compact string (like `0 9 * * 1-5`) that defines a recurring schedule — five or six fields representing minute, hour, day, month, and weekday — used by schedulers across nearly every server and CI/CD platform to trigger recurring jobs.",
        ],
      },
      {
        title: "The syntax this reads",
        list: {
          items: [
            "**`*`** — every value for that field (every minute, every hour, and so on).",
            "**`*/5`** — a step value: every 5 units, starting from the field's minimum.",
            "**`1,3,5`** — a specific list of values, comma-separated.",
            "**`1-5`** — a range, inclusive of both ends.",
          ],
        },
      },
      {
        title: "Why a visual builder helps",
        paragraphs: [
          "The field order and syntax (asterisks, ranges, step values) are easy to get subtly wrong by hand — a wrong cron expression might run hourly when you meant daily, silently, until someone notices. Building it visually and reading back the plain-English explanation catches that before it ships.",
        ],
      },
    ],
  },

  "gitignore-generator": {
    heading: "Everything you need to know about .gitignore files",
    sections: [
      {
        title: "What does .gitignore actually do?",
        paragraphs: [
          "A .gitignore file tells Git which files and folders to never track — build output, dependency folders like node_modules, local environment files, editor-specific settings — so they don't get accidentally committed to the repository.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Starting a new project**, before your first commit accidentally includes build artifacts or secrets.",
            "**Adding a new tool or framework** to an existing project that needs its own ignore patterns.",
          ],
        },
      },
      {
        title: "A word of caution",
        paragraphs: [
          "A .gitignore file only stops *new* untracked files from being added — it doesn't remove or hide files already committed to the repository's history. If a secret was already committed, adding it to .gitignore afterward doesn't retroactively remove it.",
        ],
      },
    ],
  },

  "ip-lookup": {
    heading: "Everything you need to know about IP address lookups",
    sections: [
      {
        title: "What does an IP lookup actually tell you?",
        paragraphs: [
          "Looks up the approximate geographic location (country, region, sometimes city) and network/ISP information associated with an IP address — based on public registration databases, not a precise real-time location.",
        ],
      },
      {
        title: "How accurate is this, really?",
        paragraphs: [
          "IP-based geolocation is approximate — it's generally reliable at the country level, less so at the city level, and can be noticeably wrong for mobile networks or VPN/proxy traffic, which route through infrastructure that may be far from the actual user.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Investigating suspicious traffic** in server logs.",
            "**Debugging a geolocation-based feature** that isn't behaving as expected for a specific IP.",
          ],
        },
      },
    ],
  },

  "webhook-tester": {
    heading: "Everything you need to know about testing webhooks",
    sections: [
      {
        title: "What does this actually do?",
        paragraphs: [
          "Generates a temporary, unique URL you can register as a webhook endpoint — then shows you exactly what gets sent to it (headers, body, timing) in real time, without needing to deploy your own server just to inspect incoming webhook payloads.",
        ],
      },
      {
        title: "What gets captured",
        paragraphs: [
          "Any GET, POST, PUT, PATCH, or DELETE request to your URL is captured — method, every header, query-string parameters, and the request body. The body is kept up to 10,000 characters (longer ones are truncated), which covers the vast majority of real webhook payloads from services like Stripe and GitHub.",
        ],
      },
      {
        title: "Session lifetime and limits",
        list: {
          items: [
            "**Each generated URL lasts 30 minutes** from creation, then stops accepting and showing requests — generate a new one if you need more time.",
            "**Only the most recent 20 requests are kept** per session; older ones roll off once you exceed that.",
          ],
        },
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Debugging a third-party integration** (Stripe, GitHub, a payment provider) to see exactly what payload it actually sends.",
            "**Testing a webhook consumer** during development, before your real endpoint is deployed.",
            "**Confirming headers you can't otherwise see** — a signature header, a content-type, a custom auth token a provider sends.",
          ],
        },
      },
    ],
  },

  "htaccess-generator": {
    heading: "Everything you need to know about .htaccess files",
    sections: [
      {
        title: "What is .htaccess for?",
        paragraphs: [
          "A .htaccess file lets an Apache web server apply configuration — redirects, password protection, custom error pages, caching rules — on a per-directory basis, without needing access to the server's main configuration file.",
        ],
      },
      {
        title: "When you actually need this",
        list: {
          items: [
            "**Setting up redirects** (e.g. forcing https, or www to non-www) on Apache hosting.",
            "**Password-protecting a directory** without building application-level authentication.",
            "**Custom error pages** for 404s or other status codes.",
          ],
        },
      },
      {
        title: "This only applies to Apache",
        paragraphs: [
          "If your site runs on Nginx, Vercel, or another non-Apache platform, .htaccess rules simply won't be read at all — the equivalent configuration lives elsewhere (an nginx.conf, a vercel.json, etc.) for those platforms.",
        ],
      },
      {
        title: "What this generator can build",
        list: {
          items: [
            "**Force HTTPS** — redirects any plain HTTP request to the same URL over HTTPS.",
            "**Add or remove the www prefix**, redirecting one form of your domain to the other.",
            "**Custom redirects**, mapping a specific old path to a new one.",
            "**HTTP Basic Auth**, password-protecting a directory with a realm name and a user file.",
            "**Custom error pages**, mapping a status code like 404 to a specific page.",
          ],
        },
      },
    ],
  },
};
