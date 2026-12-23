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
  title: "Power & Energy | Mexel Energy Sustain",
  description: "TES and Mexel®432 for wet-cooled power stations: reducing condenser fouling, improving efficiency, and extending asset life.",
  path: "/industries/power-energy/",
  socialTitle: "Power & Energy Solutions | Mexel Energy Sustain",
  socialDescription: "Cooling-water treatment for coal, gas, and nuclear power generation facilities.",
});

export default function PowerEnergyPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <SystemHeader
        tag="Industries / Power & Energy"
        title="Verification for Large-Scale Cold Ends."
        description="Wet-cooled power stations are where TES was born. We connect cooling-water chemistry with station-ready performance metrics to assess condenser fouling and its effect on thermal performance."
        continuity={
          <Link
            href="/knowledge-hub/case-studies/kriel"
            className="font-semibold text-emerald-700 underline-offset-4 hover:underline"
          >
            View the Kriel RT&amp;D case study →
          </Link>
        }
      />

      {/* Schematic & Technical Deep-Dive */}
      <section className="py-20 lg:py-32 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                tag="The Methodology"
                title="Cold-End Optimisation."
                description="TES is primarily designed for wet-cooled coal and gas units where the condenser is a primary source of efficiency loss."
              />
              <ul className="space-y-6">
                {[
                  { title: "Condenser Performance", desc: "Stabilise TR and TTD values by keeping condenser tubes free of biofouling and scale." },
                  { title: "Make-up Integrity", desc: "Maintain system efficiency even as make-up water quality (dam/mine water) fluctuates." },
                  { title: "MW Impact Review", desc: "Review whether cleaner surfaces correspond with measurable improvements in unit heat rate." }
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
              <div className="relative bg-[#f7f7f4] rounded-[2rem] p-8 border border-slate-100 shadow-inner">
                <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl border border-white">
                  <Image
                    src="/power-energy-v2.webp?v=4"
                    alt="Power Generation Cooling Schematic"
                    fill
                    className="object-contain bg-white"
                  />
                </div>
                <div className="mt-8 text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Condenser & Tower Circuit</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 5. Production Continuity */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Stable Cold-End Performance.</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                By maintaining the surface interface with Mexel®432, TES is intended to reduce the biological
                blanketing that causes the secondary baseline to drift from design capacity.
                The operational value is reviewed against matched-load data, inspection evidence
                and the site&apos;s existing condenser-cleaning regime.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Vacuum Stability",
                "Fouling Prevention",
                "Thermal Recovery",
                "Design Compliance"
              ].map((tag) => (
                <div key={tag} className="bg-slate-900 text-white rounded-xl p-6 text-xs font-bold uppercase tracking-tight shadow-lg">
                  {tag}
                </div>
              ))}
            </div>
          </div>

          {/* Carbon Credit Opportunity Callout */}
          <div className="mt-16 rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-8 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-900 mb-2">Emissions Methodology Review</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  Efficiency improvements at wet-cooled power stations may support derived emissions calculations.
                  Working with{" "}
                  <a
                    href="https://www.brundtland.co.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-emerald-700 hover:text-emerald-900 underline"
                  >
                    Brundtland Consulting
                  </a>, we can help clients assess whether verified thermal-efficiency data is suitable for a later VCS or DFFE methodology pathway.
                </p>
                <p className="text-xs text-slate-600 italic">
                  ASME PTC 12.2-aligned analysis can review heat-rate impact via TTD/TR. CO₂ impact remains a derived, project-specific calculation requiring separate validation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 lg:py-32 text-center bg-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-8">
            Start Your Thermal Baseline Review.
          </h2>
          <p className="text-slate-600 text-lg mb-12">
            The first step in any TES implementation is a disciplined primary → secondary baseline.
            Connect with our engineering team to begin the process.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Button asChild size="lg">
              <Link href="/contact">
                Contact Power Engineering
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/knowledge-hub/engineering-playbook">
                Explore Engineering Playbook
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
