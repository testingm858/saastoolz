import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact SaaSToolz — Support & Feedback",
  description: "Get in touch with the SaaSToolz team for support, bug reports, feature ideas or partnership questions using our contact form.",
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", title: "Contact | SaaSToolz", description: "Get in touch with the SaaSToolz team for support, bug reports, feature ideas or partnership questions using our contact form.", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
};

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-3">Contact us</h1>
      <p className="text-gray-500 mb-10">
        Bug report, billing question, tool request — send us a message and we&apos;ll get back to you.
      </p>

      <ContactForm />

      <h2 className="text-lg font-bold text-gray-900 mt-12 mb-3">Reporting a problem with a tool</h2>
      <p className="text-gray-500 text-sm leading-relaxed mb-3">
        To help us reproduce it, tell us which tool you used, what you expected, what happened
        instead (including any error message), and your browser and device. For file tools,
        mention the file type and size. Please don&apos;t paste passwords or confidential documents
        into the message.
      </p>
      <p className="text-gray-500 text-sm leading-relaxed">
        Questions about your data are covered in our{" "}
        <Link href="/privacy" className="text-violet-600 hover:underline">Privacy Policy</Link>.
      </p>
    </div>
  );
}
