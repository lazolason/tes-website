import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import type { Metadata } from "next";
import { ArrowRightIcon } from "@/components/icons/NavIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import SystemHeader from "@/components/SystemHeader";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "HVAC & Data Centres | Mexel Energy Sustain",
  description: "TES and Mexel®432 for HVAC and data centres: efficient cooling-water treatment, reduced PUE and reliable thermal management for critical infrastructure.",
  path: "/industries/hvac-data-centers/",
  socialTitle: "HVAC & Data Centre Solutions | Mexel Energy Sustain",
  socialDescription: "Cooling-water treatment for commercial HVAC, hyperscale, colocation and enterprise data centres.",
});

export default function DataCentresPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <SystemHeader
        tag="Industries / HVAC & Data Centres"
        title="Uptime for Critical Cooling."
        description="Data centres and commercial cooling systems depend on reliable chiller and cooling-tower loops. TES is assessed for heat-rejection circuits where fouling control and stable heat transfer support efficiency and uptime goals."
      />

      {/* Schematic & Problem Solving */}
      <section className="py-20 lg:py-32 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                tag="Technical Overview"
                title="PUE-Driven Performance."
                description="Modern data centres and commercial HVAC systems depend on reliable chiller loops. TES provides the surface layer stability needed for zero-fouling operations."
              />
              <ul className="space-y-6">
                {[
                  { title: "Biological Control", desc: "Keep cooling-tower basins and fill free of biofouling without aggressive oxidising agents." },
                  { title: "Chiller Efficiency", desc: "Maintain design approach temperatures on chiller condensers through film-forming protection." },
                  { title: "Water Stewardship", desc: "Optimise cycles of concentration even when using municipal or recycled water feeds." }
                ].map((item, i) => (
                  <FadeIn key={i} delay={i * 100}>
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold text-sm">
                        {i + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 uppercase tracking-tight text-sm mb-1">{item.title}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </ul>
            </div>

            <FadeIn delay={300}>
              <div className="relative bg-[#f7f7f4] rounded-[2.5rem] p-8 border border-slate-100 shadow-inner">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden shadow-2xl border border-white">
                  <Image
                    src="/schematics/data-centre-v2.webp?v=4"
                    alt="Data Centre Cooling Schematic"
                    fill
                    className="object-contain bg-white"
                  />
                </div>
                <div className="mt-8 text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Closed/Open Loop Integration</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 lg:py-32 bg-[#f7f7f4]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Lower PUE Targets", desc: "Cleaner exchangers mean better heat rejection and lower mechanical cooling energy spend." },
              { title: "Asset Longevity", desc: "Non-corrosive, film-forming chemistry protects mixed-metallurgy systems shared across IT infrastructure." },
              { title: "Predictable Ops", desc: "IoT-driven dosing and performance visibility allow for proactive maintenance instead of reactive cleaning." }
            ].map((benefit, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="bg-white p-8 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{benefit.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{benefit.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 lg:py-32 text-center bg-white">
        <div className="mx-auto max-w-4xl px-4">
          <SectionHeading
            title="Maintain Your Thermal Integrity."
            description="Discuss your cooling infrastructure and PUE goals with our data centre engineering specialists."
            centered
          />
          <div className="flex flex-wrap justify-center gap-6">
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">
                Contact HVAC/DC Team
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/knowledge-hub">
                Explore Knowledge Hub
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
