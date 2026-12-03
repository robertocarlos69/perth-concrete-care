import type { Metadata } from "next";
import Link from "next/link";

import FaqAccordion from "../components/FaqAccordion";
import { servicePageJsonLd } from "../lib/schema";
import { siteUrl } from "../lib/site";

export const metadata: Metadata = {
  title: "Bore Water Stain Removal Perth",
  description:
    "Bore water stain removal across Perth: orange iron staining treated on exposed aggregate, honed concrete, driveways and paths, then sealed so it doesn't come back. Deep staining honed out.",
  alternates: {
    canonical: "https://perthconcretecare.com.au/bore-water-stain-removal-perth",
  },
  openGraph: {
    images: [
      {
        url: "/gallery/residential-exposed-aggregate-pressure-cleaning-perth.webp",
        alt: "Cleaning a stained exposed aggregate driveway in Perth",
      },
    ],
    title: "Bore Water Stain Removal Perth | Perth Concrete Care",
    description:
      "Orange bore water staining removed from Perth concrete: treated, rinsed and sealed, or honed out when it's too deep for chemicals.",
    url: "https://perthconcretecare.com.au/bore-water-stain-removal-perth",
    siteName: "Perth Concrete Care",
    type: "website",
  },
};

const whatWeTreat = [
  ["Exposed aggregate driveways", "The classic Perth picture: orange arcs across the aggregate matching the sprinkler pattern. We treat the iron staining with dedicated removers, rinse with a surface cleaner and reseal, without washing the paste out from around the stones."],
  ["Honed and sealed concrete", "Honed finishes need care, because many bore stain products are acid-based and will dull the surface. We test first and treat gently, and where staining has soaked too deep, re-honing removes the stained layer and restores an even finish."],
  ["Paths, patios and pool surrounds", "Bore overspray hits more than the driveway. We treat and reseal connected paths, alfresco slabs and pool surrounds so the whole area comes back to one consistent, protected finish."],
  ["Heavy, long-term staining", "Years of watering cycles push iron deep into unsealed concrete. When repeated chemical treatment only lightens it, honing cuts the stained layer out entirely. That's the part most cleaning companies can't do, and we do it in-house."],
  ["Sealing after treatment", "Clean concrete left unsealed just stains again. We seal every treated surface, so the next round of overspray sits on top of the sealer and rinses off instead of soaking in."],
  ["Stopping the source", "We'll point out which sprinkler heads are hitting the concrete and what to change, because there's no point paying to remove stains that will be back in a month."],
];

const useCases = [
  "Orange or brown staining near sprinklers",
  "Staining in arcs or fans across the driveway",
  "Rust marks on paths, kerbs and pool surrounds",
  "Stains a pressure washer wouldn't shift",
  "Treated stains that keep coming back",
  "Pre-sale driveway and alfresco clean-ups",
];

const processSteps = [
  ["Assess the staining and the source", "We look at how long the staining has been building, whether the concrete is sealed, and where the overspray is coming from, so the fix lasts rather than repeats."],
  ["Test patch", "Bore stain removers are strong products. We test an inconspicuous spot first, especially on coloured or honed concrete, so there are no surprises on the main area."],
  ["Treat the iron staining", "A dedicated bore water and rust stain remover is applied and given proper dwell time to dissolve the iron deposits, then worked where the staining is heaviest."],
  ["Rinse and clean the full surface", "The whole area is rinsed and cleaned with a rotary surface cleaner for an even, stripe-free result, not just a treated patch that stands out from the rest."],
  ["Seal, or hone if it's too deep", "Once dry, the surface is sealed so future overspray rinses off. Where staining has soaked beyond what chemicals can reach, we hone the stained layer out and then seal the fresh surface."],
];

export default function Page() {
  const faqs = [
    {
      q: "Can bore water stains be removed from concrete?",
      a: "In most cases, yes. Light to moderate iron staining responds well to dedicated bore stain removers applied correctly. Heavy staining that has built up over years can usually be improved a lot chemically, and where a shadow remains, honing removes the stained layer completely. We tell you honestly which outcome to expect before we start.",
    },
    {
      q: "Will pressure washing alone remove bore stains?",
      a: "No. Iron staining is a mineral deposit bonded into the surface, and pressure alone won't shift it. Too much pressure can actually damage the concrete. It needs a product designed to dissolve iron, with pressure cleaning used for the rinse and the overall clean.",
    },
    {
      q: "Can you remove bore stains from honed concrete without damaging it?",
      a: "Yes, with care. Many bore stain removers are acid-based and can dull a honed finish, so we always test a hidden spot first and treat gently. If the staining is too deep or the finish has already been dulled, re-honing restores the surface completely, and we do that in-house.",
    },
    {
      q: "How do I stop bore stains coming back?",
      a: "Three things: keep sprinklers off the concrete, consider an iron filter or treatment system on the bore, and keep the concrete sealed. Sealing is the big one, because a sound sealer stops the iron soaking in, so overspray rinses off before it stains.",
    },
    {
      q: "What does bore stain removal cost in Perth?",
      a: "It's quoted per job, because a lightly stained path and a decade of build-up across a full driveway are very different pieces of work. Send a few photos and rough measurements and we'll come back with a fixed written price. Where staining is too deep and honing is the right fix, honing existing exposed or washed aggregate is $90 to $100 per square metre.",
    },
    {
      q: "Do you reseal the concrete afterwards?",
      a: "Yes, and we recommend it on every job. Treated concrete left bare will stain again as soon as the reticulation runs. Sealing locks the clean result in and makes future overspray a rinse-off job instead of a repeat treatment.",
    },
  ];

  const jsonLd = servicePageJsonLd({
    name: "Bore Water Stain Removal Perth",
    serviceType: "Bore water and iron stain removal from concrete",
    description:
      "Removal of orange bore water and iron staining from exposed aggregate, honed concrete, driveways and paths across the Perth metro area, with sealing after treatment and honing for deep staining.",
    url: `${siteUrl}/bore-water-stain-removal-perth`,
    breadcrumbName: "Bore Water Stain Removal Perth",
    faqs,
  });

  return (
    <main className="min-h-screen bg-stone-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-16 md:pb-20">
        <div className="flex flex-wrap items-center gap-2 text-sm text-stone-600">
          <Link href="/" className="hover:underline">Home</Link>
          <span>›</span>
          <span className="text-stone-900">Bore Water Stain Removal Perth</span>
        </div>

        <div className="mt-6 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-stone-900">
            Bore Water Stain Removal Perth
          </h1>
          <p className="mt-5 text-lg text-stone-700 leading-relaxed">
            Orange bore staining on your driveway, paths or pool surround is
            one of the most common concrete problems in Perth, and one of the
            most fixable. We treat the iron staining with the right products,
            clean the whole surface evenly, and seal it so the next overspray
            rinses off instead of soaking in. And when staining is too deep for
            any chemical, we hone it out, which most cleaning companies
            can&apos;t do.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-[15px] text-stone-700">
            {[
              "Dedicated iron and bore stain treatment",
              "Safe on exposed aggregate and honed concrete",
              "Sealed after treatment so it doesn't return",
              "Deep staining honed out in-house",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <svg className="mt-1 h-4 w-4 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {line}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:+61448483226" className="rounded-xl bg-emerald-600 px-6 py-3.5 font-bold text-white hover:bg-emerald-700 shadow-sm transition-colors">
              Call 0448 483 226
            </a>
            <Link href="/#quote" className="rounded-xl border border-emerald-300 bg-white px-6 py-3.5 font-semibold text-emerald-800 hover:bg-emerald-50 transition-colors">
              Get a free quote
            </Link>
          </div>
          <p className="mt-4 text-sm text-stone-500">
            Free quotes from photos · Most enquiries answered within 24 hours ·
            Page updated December 2026
          </p>
        </div>
      </section>

      {/* WHAT WE TREAT — white band */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900">
            What we treat
          </h2>
          <p className="mt-3 max-w-3xl text-stone-600 leading-relaxed">
            Much of Perth&apos;s groundwater carries dissolved iron. When bore
            reticulation sprays onto concrete, the water evaporates, the iron
            oxidises, and every watering cycle adds another layer of rusty
            staining. Here&apos;s where we deal with it most.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whatWeTreat.map(([title, desc]) => (
              <div key={title} className="rounded-2xl border border-stone-200 bg-white p-6 md:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-emerald-300">
                <h3 className="text-lg font-bold text-stone-900">{title}</h3>
                <p className="mt-3 text-sm text-stone-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES — stone band */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900">
          When to call us
        </h2>
        <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3 text-stone-700">
          {useCases.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <svg className="mt-1 h-4 w-4 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* PROCESS — white band */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900">
            How we remove bore water stains
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map(([title, desc], i) => (
              <li key={title} className="rounded-2xl border border-stone-200 bg-white p-6 md:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-emerald-300">
                <div className="text-sm font-bold text-emerald-700">Step {i + 1}</div>
                <h3 className="mt-2 text-lg font-bold text-stone-900">{title}</h3>
                <p className="mt-3 text-sm text-stone-700 leading-relaxed">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* COST — stone band */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900">
          How much does bore stain removal cost in Perth?
        </h2>
        <p className="mt-4 max-w-3xl text-stone-700 leading-relaxed">
          It&apos;s quoted per job, because the price comes down to the area,
          how long the staining has been building, whether the concrete is
          sealed, and whether any of it needs honing rather than chemicals.
          Where honing is the fix, honing existing exposed or washed aggregate
          is $90 to $100 per square metre as part of our{" "}
          <Link href="/honed-concrete-perth" className="font-semibold text-emerald-700 hover:underline">honed concrete</Link>{" "}
          service. Send a few photos of the staining and rough measurements and
          we&apos;ll tell you honestly whether it will treat out or needs
          honing, with a fixed written price either way.
        </p>
        <div className="mt-6">
          <Link href="/#quote" className="inline-block rounded-xl bg-emerald-600 px-6 py-3.5 font-bold text-white hover:bg-emerald-700 shadow-sm transition-colors">
            Get a stain removal quote
          </Link>
        </div>
      </section>

      {/* SERVICE AREA + RELATED — white band */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
            <div className="rounded-3xl border border-stone-200 bg-stone-50 p-7 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-stone-900">Service area</h2>
              <p className="mt-4 text-sm text-stone-700 leading-relaxed">
                The Perth metro area, north and south of the river, from the
                Butler corridor and Joondalup to Rossmoyne, Canning Vale and
                Fremantle. Bore staining is heaviest in suburbs on bore
                reticulation, and we see it everywhere from Wanneroo to Canning
                Vale.
              </p>
              <h3 className="mt-6 text-sm font-bold text-stone-800">Typical jobs</h3>
              <ul className="mt-3 list-disc pl-5 text-sm text-stone-700 space-y-1.5">
                <li>Exposed aggregate driveways</li>
                <li>Honed alfresco &amp; pool surrounds</li>
                <li>Paths &amp; kerb lines</li>
                <li>Pre-sale clean-ups</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-stone-200 bg-stone-50 p-7 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-stone-900">Free quotes</h2>
              <p className="mt-4 text-sm text-stone-700 leading-relaxed">
                Send photos of the staining with rough measurements and
                we&apos;ll tell you whether it will treat out or needs honing,
                with a fixed price either way.
              </p>
              <Link href="/#quote" className="mt-6 inline-block w-full rounded-xl bg-emerald-600 px-4 py-3 text-center font-bold text-white hover:bg-emerald-700 transition-colors">
                Request a quote
              </Link>
              <p className="mt-3 text-xs text-stone-500">
                Fixed-price written quote · No obligation
              </p>

              <div className="mt-5 border-t border-stone-200 pt-4">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
                  Guides &amp; advice
                </div>
                <div className="mt-3 grid gap-3 text-sm">
                  <Link href="/blog/remove-bore-water-stains-concrete-perth" className="rounded-xl border border-stone-200 bg-white px-4 py-3 hover:bg-stone-50 hover:border-emerald-300 hover:translate-x-1 transition-all duration-200">How to remove bore stains yourself →</Link>
                  <Link href="/blog/cleaning-resealing-honed-exposed-aggregate-perth" className="rounded-xl border border-stone-200 bg-white px-4 py-3 hover:bg-stone-50 hover:border-emerald-300 hover:translate-x-1 transition-all duration-200">Cleaning &amp; resealing guide →</Link>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-stone-200 bg-stone-50 p-7 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-stone-900">Related services</h2>
              <div className="mt-4 grid gap-3 text-sm">
                <Link href="/honed-concrete-perth" className="rounded-xl border border-stone-200 bg-white px-4 py-3 hover:bg-stone-50 hover:border-emerald-300 hover:translate-x-1 transition-all duration-200">Honed concrete →</Link>
                <Link href="/concrete-grinding-perth" className="rounded-xl border border-stone-200 bg-white px-4 py-3 hover:bg-stone-50 hover:border-emerald-300 hover:translate-x-1 transition-all duration-200">Concrete grinding →</Link>
                <Link href="/concrete-repair-perth" className="rounded-xl border border-stone-200 bg-white px-4 py-3 hover:bg-stone-50 hover:border-emerald-300 hover:translate-x-1 transition-all duration-200">Concrete repair →</Link>
                <Link href="/contact" className="rounded-xl border border-stone-200 bg-white px-4 py-3 hover:bg-stone-50 hover:border-emerald-300 hover:translate-x-1 transition-all duration-200">Contact →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ — stone band */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900">
          Bore stain removal FAQ
        </h2>
        <p className="mt-2 text-sm text-stone-600">Click a question to expand.</p>
        <div className="mt-8">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
    </main>
  );
}
