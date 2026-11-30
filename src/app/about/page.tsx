import Link from "next/link";
import { absoluteUrl, breadcrumbJsonLd, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: "Learn how Mitch Russo's Profit Stacking Secrets framework, calculator, builder, and practical resources help owners find overlooked profit opportunities.",
  path: "/about",
});

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${absoluteUrl("/about")}#webpage`,
        url: absoluteUrl("/about"),
        name: "About Profit Stacking Secrets",
        description: "The framework, tools, and educational resources behind Profit Stacking Secrets.",
        isPartOf: { "@id": absoluteUrl("/#website") },
        about: { "@id": absoluteUrl("/#organization") },
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };

  return (
    <main className="min-h-screen bg-[#f3f4f6] px-5 py-16 text-[#18211f]">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <article className="mx-auto max-w-3xl rounded-lg bg-white p-8 shadow-sm sm:p-12">
        <Link href="/" className="text-sm font-bold uppercase tracking-[0.12em] text-[#1f6f5b]">Back to Profit Stacking Secrets</Link>
        <h1 className="mt-8 text-4xl font-black">About Profit Stacking Secrets</h1>
        <p className="mt-6 text-base leading-8 text-[#5d6d66]">
          Profit Stacking Secrets is Mitch Russo&apos;s framework for finding revenue, margin, follow-up, delivery, and leverage opportunities that already exist inside an owner-led business.
        </p>
        <p className="mt-4 text-base leading-8 text-[#5d6d66]">
          The site begins with self-diagnosis: use the calculator to identify a weak business lever, turn that finding into an implementation path with the builder, and use the book and resource library to understand the underlying decisions.
        </p>
        <p className="mt-4 text-base leading-8 text-[#5d6d66]">
          Curated partner offers remain available as optional next steps. They are secondary to the educational tools, clearly disclosed when affiliate relationships apply, and should be evaluated for fit before purchase.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/calculator" className="rounded-md bg-[#19745d] px-5 py-3 text-sm font-black text-white">Run the calculator</Link>
          <Link href="/book" className="rounded-md border border-[#cbd8cf] px-5 py-3 text-sm font-black">Explore the book</Link>
          <Link href="/resources" className="rounded-md border border-[#cbd8cf] px-5 py-3 text-sm font-black">Read the resources</Link>
        </div>
      </article>
    </main>
  );
}
