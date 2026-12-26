// ─── Category page depth content ──────────────────────────────────────────────
//
// Hand-authored for the highest-value categories (highest search volume /
// most tools / clearest task-based intent). Categories without an entry here
// still get their existing header + tools grid + a link to any matching
// blog guide — just without the long-form task breakdown.

import type { ToolCategory } from "./tools";
import type { ToolFaq } from "./toolSeo";

export interface TaskGuideItem {
  task: string;
  toolId: string;
}

export interface CategoryContent {
  paragraphs: string[];
  taskGuide: TaskGuideItem[];
  privacyNote: string;
  faqs: ToolFaq[];
}

export const CATEGORY_CONTENT: Partial<Record<ToolCategory, CategoryContent>> = {
  pdf: {
    paragraphs: [
      "PDF is the one format almost every document ends up in eventually — contracts, invoices, scanned forms, reports — which also means it's the format people most often need to *change* before they can actually use it. That usually means one of a handful of jobs: combining several PDFs into one, shrinking a file that's too big to email, pulling a document apart into individual pages, converting it to or from Word, or getting the text out of a scan that's really just a picture.",
      "Each of those is a distinct, purpose-built tool below rather than one do-everything converter, because the right settings for compressing a scanned contract are very different from the right settings for merging two clean digital PDFs. Start from the task you're trying to finish, not the tool name.",
    ],
    taskGuide: [
      { task: "Combine several PDFs into one document", toolId: "pdf-merge" },
      { task: "Shrink a PDF that's too large to email or upload", toolId: "pdf-compress" },
      { task: "Split a PDF into individual pages or ranges", toolId: "pdf-split" },
      { task: "Make a scanned document's text searchable and copyable", toolId: "pdf-ocr" },
      { task: "Turn a PDF into an editable Word document", toolId: "pdf-to-word" },
      { task: "Remove or add password protection", toolId: "pdf-unlock" },
    ],
    privacyNote:
      "Every PDF tool here runs the actual processing on our servers only for the moment it takes to complete the job — files are deleted within 1 hour, never reviewed by a human, and never used for anything beyond the single operation you requested. Nothing requires an account, so there's no persistent record tying a document to your identity.",
    faqs: [
      { q: "Which PDF tool should I use to reduce file size for email?", a: "Compress PDF — text always stays selectable and sharp. Pick Lossless to change nothing visible, Recommended for the best balance, or Smallest when you are up against a hard size limit." },
      { q: "Can I edit a PDF's actual text directly?", a: "Not in-place — convert it to Word with PDF to Word, edit it there, then convert back to PDF with Word to PDF if you need to redistribute it as a PDF again." },
      { q: "My PDF is a scan — why can't I select the text?", a: "A scanned PDF is really just an image of a page, not real text. Run it through PDF OCR first to extract selectable, searchable text from it." },
      { q: "Is it safe to upload a contract or ID document?", a: "Files are processed securely and deleted from our servers within 1 hour — but for maximum caution with highly sensitive documents, redact anything you don't need processed before uploading." },
    ],
  },
  image: {
    paragraphs: [
      "Most image problems fall into a short list: the file is too big, it's in the wrong format, it's the wrong dimensions, or it's carrying metadata (like GPS location) you didn't mean to share. The tools below are split along exactly those lines rather than bundled into one generic \"image editor,\" because compressing a photo for a website and converting a logo to a transparent PNG call for completely different controls.",
      "A quick rule of thumb: use Image Compressor when the file size is the problem and the format is fine; use Image Converter when the format itself needs to change (say, PNG to WebP for a faster site); and check Image Metadata Viewer before publishing any photo taken on a phone, since it may still contain the exact GPS coordinates of where it was shot.",
    ],
    taskGuide: [
      { task: "Shrink a photo's file size for a faster website", toolId: "image-compress" },
      { task: "Convert between JPG, PNG, WebP and AVIF", toolId: "image-convert" },
      { task: "Resize an image to exact pixel dimensions", toolId: "image-resize" },
      { task: "Strip GPS/EXIF metadata before sharing a photo", toolId: "image-metadata-remove" },
      { task: "Generate a favicon in every required size", toolId: "favicon-generator" },
      { task: "Pick exact HEX/RGB values from an image", toolId: "color-picker" },
    ],
    privacyNote:
      "Image tools here process files on our servers only for the moment it takes to complete the job, then delete them within 1 hour. That matters most for the metadata tools specifically — a photo's EXIF data can include the exact time and GPS location it was taken, which is worth stripping before you post it publicly.",
    faqs: [
      { q: "Which format should I use for a website — JPG, PNG or WebP?", a: "WebP for the best size-to-quality ratio with wide browser support today; JPG for maximum compatibility with photos; PNG only when you specifically need transparency." },
      { q: "Will compressing my image make it blurry?", a: "The compressor shows a live before/after so you can find the point where file size drops significantly with no visible quality loss, rather than guessing." },
      { q: "How do I know if my photo has GPS data attached?", a: "Run it through Image Metadata Viewer first — it shows any embedded GPS coordinates, camera model and timestamp before you decide whether to strip it." },
      { q: "Can I batch-process multiple images at once?", a: "Check each tool's upload area — several, like JPG to PDF, accept multiple files at once; single-image tools are built for precision on one file at a time." },
    ],
  },
  developer: {
    paragraphs: [
      "These are the small, repetitive jobs that come up constantly while building software — formatting a blob of minified JSON so you can actually read it, decoding a JWT to see what's inside without writing a script, generating a UUID, or diffing two versions of a config file. None of them are hard problems, but they're annoying enough to context-switch for, so having them all in one place, working instantly with no install, saves the actual friction.",
      "Most of these tools send what you paste to our servers, which process it and return the result without storing it; JSON Viewer is the exception and works entirely in your browser. Before pasting a real API response, token or connection string, replace the secrets with sample values.",
    ],
    taskGuide: [
      { task: "Format and validate a JSON payload", toolId: "json-formatter" },
      { task: "Decode a JWT to inspect its payload", toolId: "jwt-decoder" },
      { task: "Generate hashes (MD5, SHA-256, etc.)", toolId: "hash-generator" },
      { task: "Test a regular expression against sample text", toolId: "regex-tester" },
      { task: "Compare two versions of text or code", toolId: "diff-checker" },
      { task: "Generate a .gitignore for your stack", toolId: "gitignore-generator" },
    ],
    privacyNote:
      "Apart from JSON Viewer, the tools here process your input on our servers and do not store it. That includes formatting, encoding, decoding and hashing, so do not paste live API keys, passwords or production tokens — use redacted or sample values instead.",
    faqs: [
      { q: "Is it safe to paste a real API response or token into these tools?", a: "Use a redacted or sample value. JSON Viewer works entirely in your browser, but the other tools here, including JSON Formatter and JWT Decoder, send your input to our servers to process it. It isn't stored, yet live secrets are safest kept out of any online tool." },
      { q: "Can I use these tools in a CI pipeline or script?", a: "These are meant for quick manual checks in the browser — for automation, use the equivalent library or CLI in your language of choice." },
      { q: "Why does JWT Decoder show the payload without needing the secret?", a: "A JWT's header and payload are only Base64-encoded, not encrypted, so anyone can read them without the signing secret — the secret is only needed to verify the signature is valid, which is a separate step." },
      { q: "Do these tools support very large files?", a: "They suit typical development-sized payloads. For very large inputs, a local command-line tool will be faster and more reliable." },
    ],
  },
  seo: {
    paragraphs: [
      "Technical SEO is mostly a checklist problem: does the page have a title and description, is there a canonical tag pointing at the right URL, does robots.txt allow the pages you want crawled, is there a sitemap listing them, and does structured data mark up what the page actually is. None of that requires guesswork — it requires generating the right tag, in the right format, and putting it in the right place.",
      "The tools below cover that checklist end to end: build the on-page meta tags first, then robots.txt and a sitemap so crawlers can find and are allowed to index your pages, then schema markup so search engines understand what the page represents (an article, a product, an FAQ) well enough to potentially show a rich result for it.",
    ],
    taskGuide: [
      { task: "Generate title, description and social preview tags", toolId: "meta-tag-generator" },
      { task: "Control what search engines are allowed to crawl", toolId: "robots-txt" },
      { task: "Build an XML sitemap for your pages", toolId: "sitemap-generator" },
      { task: "Add JSON-LD structured data for rich results", toolId: "schema-generator" },
      { task: "Check keyword density before publishing", toolId: "keyword-density" },
      { task: "Trace a redirect chain for a broken link", toolId: "redirect-checker" },
    ],
    privacyNote:
      "Your input is sent to our servers to generate the output and is not stored. Tools that check a URL, such as Redirect Checker and HTTP Header Checker, request that address from our servers. The generated tags and files are yours to use on as many sites as you need.",
    faqs: [
      { q: "Do I need all of these tags on every page?", a: "Title and meta description, yes, on every page. Canonical tags matter most when similar content is reachable at multiple URLs. Open Graph and Twitter Card tags matter most for pages you expect to be shared on social media." },
      { q: "What's the difference between robots.txt and a noindex tag?", a: "robots.txt tells crawlers which paths to avoid crawling at all; a noindex meta tag lets a page be crawled but tells search engines not to show it in results. Use noindex, not robots.txt, if a page must stay fully out of search results." },
      { q: "Does adding schema markup guarantee a rich result in Google?", a: "No — correct markup makes a page eligible for a rich result, but whether Google actually shows one depends on their own algorithms and isn't guaranteed." },
      { q: "How do I check that my sitemap and robots.txt are actually live?", a: "Visit yoursite.com/robots.txt and yoursite.com/sitemap.xml directly in a browser after uploading — both should load as plain text/XML with a 200 status, not a 404." },
    ],
  },
  calculator: {
    paragraphs: [
      "These calculators answer questions that are easy to get slightly wrong by hand: what a loan really costs each month, how much of a price is tax, what margin a sale leaves, or when a pregnancy is due. Each one has its own page with the inputs it needs and an explanation of how to read the result.",
      "They fall into four groups. Money covers loans, mortgages, GST/VAT, currency, profit margin, ROI and Zakat. Health covers BMI, BMR, calories and pregnancy dates. Work and business covers SaaS recurring revenue and meeting cost. Everyday covers age, percentages, time zones, fuel cost and unit conversion.",
      "A calculator gives an estimate from the numbers you enter. For a loan or mortgage offer, a medical question or a tax filing, confirm the figure with your lender, doctor or adviser before acting on it.",
    ],
    taskGuide: [
      { task: "Work out the monthly payment on a personal or car loan", toolId: "loan-calculator" },
      { task: "Estimate a home loan payment and total interest", toolId: "mortgage-calculator" },
      { task: "Add GST or VAT to a price, or take it back out", toolId: "gst-calculator" },
      { task: "Check the margin and markup on a sale", toolId: "profit-calculator" },
      { task: "Estimate how many calories you use in a day", toolId: "calorie-calculator" },
      { task: "Convert length, weight, temperature or volume", toolId: "unit-converter" },
    ],
    privacyNote:
      "Most calculators send the numbers you enter to our servers to compute the result and do not store them. Unit Converter runs entirely in your browser.",
    faqs: [
      { q: "Which calculator should I use for a loan versus a mortgage?", a: "Use Loan / EMI Calculator for a fixed-rate personal, car or education loan where you know the amount, rate and term. Use Mortgage Calculator for a home purchase." },
      { q: "Where do the currency rates come from?", a: "Currency Converter uses daily European Central Bank reference rates for 30 major currencies. The rate your bank or card provider gives you will usually differ." },
      { q: "Is BMR the same as daily calorie needs?", a: "No. BMR is the energy your body uses at complete rest. Daily needs are higher because they add activity, which Calorie Calculator estimates from your activity level." },
    ],
  },
  writing: {
    paragraphs: [
      "This group covers the text chores that come up around writing and paperwork: fixing capitalisation, cleaning up pasted text, turning a headline into a URL slug, generating a password, and producing documents such as invoices, resumes and contract drafts.",
      "For cleaning a messy list, the order matters. Remove extra spaces first, then remove duplicate lines, then sort. Duplicate matching is exact, so a trailing space or a different capital letter makes two lines count as different.",
      "Contract Builder produces a starting template, not legal advice. Have a qualified lawyer review anything you intend to sign.",
    ],
    taskGuide: [
      { task: "Change text to Title Case, camelCase or snake_case", toolId: "case-converter" },
      { task: "Strip stray spaces and blank lines from pasted text", toolId: "remove-spaces" },
      { task: "Delete repeated lines from a list", toolId: "remove-duplicates" },
      { task: "Make a clean URL from a headline", toolId: "slug-generator" },
      { task: "Bill a client and export the invoice", toolId: "invoice-generator" },
      { task: "Put together a resume and save it as a PDF", toolId: "resume-builder" },
    ],
    privacyNote:
      "Most writing tools send your text to our servers to process it and do not store it. Invoice Generator builds the document in your browser, but records the invoice number, company and customer details and total when you print or export it.",
    faqs: [
      { q: "Will Remove Duplicate Lines change the order of my list?", a: "No. The first occurrence of each line stays where it was and only later repeats are removed." },
      { q: "Should I use a generated password as it is?", a: "Generate a different one for every account and keep it in a password manager. Length matters more than memorability when a manager stores it for you." },
      { q: "Are the contract templates legally binding?", a: "A template is only a draft. Whether a signed agreement is enforceable depends on its contents and your jurisdiction, so get legal review for anything important." },
    ],
  },
  design: {
    paragraphs: [
      "These generators write the CSS and SVG that is tedious to type from memory: gradients, shadows, buttons, keyframe animations, grid and flexbox layouts, blob shapes and color palettes. You set a few values and copy the result into your own stylesheet or markup.",
      "A practical order for a new page is to choose the palette first, lay out the structure with grid or flexbox, then add depth and motion. Check text contrast against your chosen colors before you ship, and keep animations short so they do not get in the way of reading.",
    ],
    taskGuide: [
      { task: "Build a set of colors from one base color", toolId: "color-palette" },
      { task: "Create a two-color background gradient", toolId: "gradient-generator" },
      { task: "Give a card some depth", toolId: "box-shadow" },
      { task: "Lay out rows and columns", toolId: "grid-generator" },
      { task: "Line up items along one axis", toolId: "flexbox-generator" },
      { task: "Add a fade, slide, bounce or spin effect", toolId: "animation-generator" },
    ],
    privacyNote:
      "The values you choose are sent to our servers to build the code, which is returned to you and not stored. The CSS and SVG you generate are yours to use.",
    faqs: [
      { q: "Grid or flexbox?", a: "Use flexbox when items run in one direction, such as a navigation bar. Use grid when you need rows and columns to line up together, such as a card gallery." },
      { q: "Do I need a framework to use the generated code?", a: "No. It is plain CSS or SVG, so it works in any project." },
    ],
  },
  audio: {
    paragraphs: [
      "There are two audio tools here. Audio Converter changes a file between MP3, WAV, OGG and FLAC. Audio Watermark mixes a short clip, such as a spoken tag, repeatedly into a track so you can share a preview without handing over the clean version.",
      "Choose the format by what happens next. MP3 plays almost everywhere and keeps files small. WAV is uncompressed and suits editing. FLAC keeps full quality in a smaller file than WAV. Converting an MP3 to WAV or FLAC does not restore detail that MP3 compression already removed, so convert from your best source.",
    ],
    taskGuide: [
      { task: "Convert a recording to another format", toolId: "audio-converter" },
      { task: "Protect a preview track before you are paid", toolId: "audio-watermark" },
    ],
    privacyNote:
      "Audio files are uploaded to our servers, processed, and deleted within 1 hour.",
    faqs: [
      { q: "What format is the watermarked track?", a: "An MP3, whatever formats you upload." },
      { q: "What if my watermark clip is shorter than the track?", a: "It loops for the full length of the main track." },
    ],
  },
};

export const CATEGORY_BLOG_SLUGS: Partial<Record<ToolCategory, string[]>> = {
  pdf: ["complete-guide-to-pdf-tools", "compress-pdf-without-losing-quality"],
  image: ["practical-guide-to-image-tools"],
  developer: ["jwt-tokens-explained"],
  seo: ["technical-seo-checklist"],
  writing: ["strong-passwords-explained", "how-to-create-a-free-professional-invoice-online-no-signup-required"],
  calculator: ["how-loan-emi-works"],
  design: ["color-palette-guide"],
  audio: ["audio-formats-and-watermarking-guide"],
};
