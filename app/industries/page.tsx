import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { INDUSTRIES_DATA } from "@/lib/data";
// REMOVED: FadeIn (Too flashy)
import SystemHeader from "@/components/SystemHeader";
// REMOVED: NavIcons import (Using inline SVG for safety)
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "Core Industries | Mexel Energy Sustain",
  description: "TES and Mexel®432 applications for critical infrastructure: power generation, heavy industry and mining cooling systems.",
  path: "/industries/",
  socialTitle: "Core Industries | Mexel Energy Sustain",
  socialDescription: "Cooling-water efficiency for power generation, heavy industry and mining.",
});

export default function IndustriesPage() {

  // STRATEGY: Filter specifically for the "Big Budget" sectors.
  // We match keywords to find the right cards from your data file.
  const TARGET_KEYWORDS = ['Power', 'Mining', 'HVAC', 'Data', 'Heavy'];

  const strategicIndustries = INDUSTRIES_DATA.filter(industry =>
    TARGET_KEYWORDS.some(keyword => industry.title.includes(keyword))
  );

  // FALLBACK: If filter fails, show first 3 (Power is usually first)
  const displayIndustries = strategicIndustries.length > 0
    ? strategicIndustries
    : INDUSTRIES_DATA.slice(0, 3);

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <SystemHeader
        tag="Core Infrastructure"
        title="Sectors Engineered for Thermal Recovery."
        description="Our primary → secondary baseline methodology is designed for high-MW environments where cooling-water performance is a critical production constraint."
      />

      {/* Industries Grid (Static & Serious) */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:gap-24">
            {displayIndustries.map((industry, index) => (
              // REMOVED: FadeIn Wrapper
              <div key={industry.id} className={index % 2 === 1 ? "lg:flex-row-reverse flex flex-col lg:flex-row gap-12 lg:items-start" : "flex flex-col lg:flex-row gap-12 lg:items-start"}>

                {/* Image Side (Clean, No Hover Zoom) */}
                <div className="lg:w-1/2">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl shadow-lg border border-slate-200 bg-slate-100">
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    {/* Professional Static Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                  </div>
                </div>

                {/* Content Side */}
                <div className="lg:w-1/2 pt-4">
                  {/* Icon Badge (Static) */}
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-emerald-50 text-emerald-700 mb-6 border border-emerald-100">
                    {industry.icon && <industry.icon className="w-6 h-6" />}
                  </div>

                  <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                    {industry.title}
                  </h2>

                  <p className="text-lg text-slate-600 leading-relaxed mb-8">
                    {industry.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 mb-10">
                    {industry.benefits?.map((benefit) => (
                      <div key={benefit} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                        {benefit}
                      </div>
                    ))}
                  </div>

                  <Button asChild variant="secondary" className="border-slate-200 hover:bg-[#f7f7f4]">
                    <Link href={`/industries/${industry.slug}`}>
                      Technical Specifications
                      {/* Inline SVG Arrow */}
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 ml-2 text-emerald-600">
                        <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                      </svg>
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-slate-200/70 bg-[#f7f7f4] py-16 lg:py-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
              Engineering assessment
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Engineering Assessment
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              We provide a high-level technical audit of your thermal delta potential based on your current condenser data sheets.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-slate-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Request Specifications
            </Link>
            <a
              href="https://wa.me/27794648298"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-slate-600 underline-offset-4 transition-colors hover:text-emerald-700 hover:underline"
            >
              Talk to Engineering
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
