import { buildMetadata } from "@/lib/seo";
import { Metadata } from 'next';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';
import SystemHeader from '@/components/SystemHeader';

const knowledgeHubSocialImage = {
  url: "/og/knowledge-hub.png",
  width: 1200,
  height: 630,
  alt: "Mexel Energy Sustain knowledge hub social preview",
};

export const metadata: Metadata = buildMetadata({
  title: "Knowledge Hub | Mexel Energy Sustain",
  description: "TES Knowledge Base: methodology, engineering FAQ, evidence library and advanced technical guidance for wet-cooled power stations and industrial cooling.",
  path: "/knowledge-hub/",
  socialTitle: "Knowledge Hub | Mexel Energy Sustain",
  socialDescription: "Central reference for engineers evaluating TES: methodology, FAQ, case studies and advanced technical guidance.",
  image: knowledgeHubSocialImage,
});

// Reusable Checkmark Icon Component
const CheckIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

export default function KnowledgeHubPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <SystemHeader
        tag="Knowledge Hub"
        title="TES Knowledge Base"
        description="A central reference for engineers, chemistry teams, operations staff, and station leadership evaluating the Thermal Efficiency Solution (TES) for wet-cooled units. This hub explains the method, data requirements, and evidence used to review TES performance."
      />

      {/* Featured Playbook */}
      <section className="border-b border-slate-200/70 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
              Engineering Playbook
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
              TES Engineering Playbook
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              A structured, engineering-first guide covering fundamentals, readiness,
              troubleshooting, and compliance. Built for structured technical evaluation.
            </p>
          </div>
          <Link
            href="/knowledge-hub/engineering-playbook"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Open playbook
          </Link>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="border-b border-slate-200/70 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <nav aria-label="On this page" className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-slate-600">
            {[
              { href: "#methodology", label: "Methodology" },
              { href: "#faq", label: "Engineer FAQ" },
              { href: "#evidence", label: "Standards & Evidence" },
              { href: "#advanced", label: "Advanced Guidance" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-slate-600 underline-offset-4 transition-colors hover:text-emerald-700 hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* A. TES Methodology */}
      <section id="methodology" className="border-b bg-[#f7f7f4]">
        <div className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              A. TES Methodology
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              <strong>Baseline → Intervention → Review.</strong> Every TES deployment follows a strict,
              repeatable, engineering-centred process aligned with Eskom verification protocols.
            </p>
          </FadeIn>

          <div className="mt-10 space-y-8">
            {/* Phase 1: Baseline */}
            <FadeIn delay={100}>
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                    <span className="text-xl font-bold text-emerald-700">1</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-900">
                      Baseline (3–4 weeks)
                    </h3>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      A clean, non-intervention period that establishes how the condenser and
                      cooling-water system currently behaves.
                    </p>

                    <h4 className="mt-4 text-sm font-semibold text-slate-900">Required measurements:</h4>
                    <ul className="mt-2 grid gap-2 text-sm text-slate-700 md:grid-cols-2">
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Cooling-water inlet & outlet temperatures
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Temperature Rise (TR)
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Terminal Temperature Difference (TTD)
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Condenser vacuum stability
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        ΔT across cooling towers
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Plant load profile (min/avg/max)
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Make-up water quality
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Operating constraints & excursions
                      </li>
                    </ul>

                    <div className="mt-4 rounded-lg bg-emerald-50 p-4">
                      <h4 className="text-sm font-semibold text-emerald-900">Purpose of baseline:</h4>
                      <ul className="mt-2 space-y-1 text-sm text-emerald-800">
                        <li>• Quantify fouling as a <em>variable</em>, not background noise</li>
                        <li>• Understand TR/TTD behaviour relative to load</li>
                        <li>• Confirm operational stability before intervention</li>
                        <li>• Build a defendable dataset for GM/engineering decision-making</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Phase 2: Intervention */}
            <FadeIn delay={200}>
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                    <span className="text-xl font-bold text-emerald-700">2</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-900">
                      Intervention (4–6 weeks)
                    </h3>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      The TES system is implemented using:
                    </p>

                    <div className="mt-4 grid gap-3 md:grid-cols-3">
                      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                        <p className="text-sm font-semibold text-emerald-900">Mexel®432</p>
                        <p className="text-xs text-emerald-700 mt-1">(chemistry)</p>
                      </div>
                      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                        <p className="text-sm font-semibold text-emerald-900">Thingy:91X dosing skid</p>
                        <p className="text-xs text-emerald-700 mt-1">(IoT)</p>
                      </div>
                      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                        <p className="text-sm font-semibold text-emerald-900">Performance view</p>
                        <p className="text-xs text-emerald-700 mt-1">(cooling-water)</p>
                      </div>
                    </div>

                    <h4 className="mt-4 text-sm font-semibold text-slate-900">What happens during intervention:</h4>
                    <ul className="mt-2 space-y-2 text-sm text-slate-700">
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Mexel®432 forms a microscopic surface film
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Existing biofilm, suspended solids, mud/ash may loosen and detach
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Tube-side heat-transfer indicators are monitored during dosing
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        TR and TTD are compared against the baseline trend
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Dosing events are automatically logged for transparency
                      </li>
                    </ul>

                    <div className="mt-4 rounded-lg bg-slate-100 p-4">
                      <p className="text-sm text-slate-700">
                        <strong>Station involvement:</strong> scoped before work starts. TES is planned
                        around turbine, boiler, chemistry and operations constraints.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Phase 3: Review */}
            <FadeIn delay={300}>
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                    <span className="text-xl font-bold text-emerald-700">3</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-slate-900">
                      Review (2–3 weeks)
                    </h3>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      Post-intervention analysis where performance data is compared against baseline
                      conditions at matched load and ambient temperature.
                    </p>

                    <h4 className="mt-4 text-sm font-semibold text-slate-900">Review deliverables:</h4>
                    <ul className="mt-2 space-y-2 text-sm text-slate-700">
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Baseline vs intervention comparison reports
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        TR/TTD trend review
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Heat-rate or efficiency calculations where data quality supports them
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Dosing event log and chemistry compliance summary
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckIcon className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                        Recommendations for ongoing TES deployment
                      </li>
                    </ul>

                    <div className="mt-4 rounded-lg bg-emerald-50 p-4">
                      <h4 className="text-sm font-semibold text-emerald-900">Success criteria:</h4>
                      <p className="mt-2 text-sm text-emerald-800">
                        Measurable improvement in condenser performance, validated against baseline data
                        with full transparency of dosing events and operational conditions. All findings
                        are structured for engineering and management review.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* B. Engineer FAQ */}
      <section id="faq" className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              B. Engineer FAQ
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              Common technical questions regarding implementation, compatibility, and operations.
            </p>
          </FadeIn>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <FadeIn delay={100}>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-900">Does TES require plant shutdown for installation?</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    The preferred arrangement is an online dosing point on the cooling-water inlet
                    line. Final installation timing is confirmed during station scoping.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">How does it affect my existing chemistry program?</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Mexel®432 can be assessed as an alternative to parts of an existing cooling-water
                    program. Any change to biocide, dispersant or anti-scalant dosing is site-specific
                    and should be agreed with the station chemistry team.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Is it safe for condenser tube metallurgy?</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Metallurgy compatibility is checked against the relevant SDS/TDS and site
                    materials list before dosing. The product is positioned as a film-forming
                    chemistry, but final use remains site-specific.
                  </p>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-slate-900">What about high-solids or high-turbidity water?</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    TES is intended for cooling-water systems with variable quality, but high solids
                    can mask the signal or exceed hydraulic capacity. Primary screening and stable
                    operations remain important.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">How do we verify the results?</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    We reference ASME PTC 12.2 methodology where applicable. TTD, TR, condenser
                    vacuum, chemistry and operating events are reviewed against comparable baseline
                    conditions.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Is the dosing automated?</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    The TES skid can be configured for traceable dosing. Dosing events are logged so
                    they can be reconciled with station data during review.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* C. Standards & Evidence */}
      <section id="evidence" className="border-b bg-[#f7f7f4]">
        <div className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
            <div className="flex-1">
              <FadeIn>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
                  C. Industry Standards & Compliance
                </h2>
                <p className="mt-3 text-base text-slate-700 leading-relaxed">
                  The TES approach is built around recognised engineering references, documented
                  handling information, and site-specific compliance checks.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="rounded-lg border border-slate-200 bg-white p-5">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <span className="text-emerald-600">ASME PTC 12.2</span>
                      <span className="text-xs font-normal text-slate-500 uppercase tracking-wide border border-slate-200 rounded px-1.5 py-0.5">Methodology</span>
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      &quot;Steam Surface Condensers&quot; Performance Test Code. It is used as a
                      reference for condenser data collection and result interpretation where
                      the available station data supports that level of review.
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-white p-5">
                    <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                      <span className="text-emerald-600">Environmental & SDS</span>
                      <span className="text-xs font-normal text-slate-500 uppercase tracking-wide border border-slate-200 rounded px-1.5 py-0.5">Compliance</span>
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      SDS, TDS and supporting environmental documents are available for technical
                      review. Local discharge limits and site permits determine how any chemistry
                      change is implemented.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="lg:w-1/3">
              <FadeIn delay={200}>
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Evidence Library
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Request access to our detailed compliance documentation.
                  </p>
                  <ul className="mt-5 space-y-3 text-sm text-slate-700">
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                      <span>Verification Protocol (Tutuka/Kriel)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                      <span>Eskom/WRC-related technical references where available</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                      <span>SDS/TDS and toxicology documents</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                      <span>Corrosion Inhibition Studies</span>
                    </li>
                  </ul>
                  <div className="mt-6 border-t border-slate-200 pt-5">
                    <Link href="/contact" className="flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-emerald-700">
                      Request access <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* D. Advanced Technical Guidance */}
      <section id="advanced" className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-14 lg:py-20">
          <FadeIn>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              D. Advanced Technical Guidance
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              Deeper integration details for station chemists and systems engineers.
            </p>
          </FadeIn>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <FadeIn delay={100}>
              <div className="p-6 rounded-lg bg-[#f7f7f4] border border-slate-100 h-full">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center mb-4 text-emerald-600">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Dosing Logic</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  TES uses a pulsed dosing strategy rather than default continuous feed. This
                  targets the surface interface and allows chemical runtime and volume to be
                  reviewed against the site&#39;s existing treatment program.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="p-6 rounded-lg bg-[#f7f7f4] border border-slate-100 h-full">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-4 text-blue-600">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">IoT Integration</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  The Thingy:91 dosing skid operates autonomously but can integrate
                  with plant DCS via SCADA/Modbus if required. Note: We prefer
                  independent cloud logging for audit-trail verification.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={300}>
              <div className="p-6 rounded-lg bg-[#f7f7f4] border border-slate-100 h-full">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center mb-4 text-amber-600">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Troubleshooting</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  High TTD is not always fouling. Our protocol helps distinguish between
                  fouling, air ingress, and passing valves. The baseline phase is critical
                  to rule out non-fouling mechanical issues before dosing begins.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-200/70 bg-[#f7f7f4]">
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
              Next step
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Ready to explore TES for your operation?
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Whether you&apos;re evaluating TES for a power station unit, industrial cooling system,
              or process application, we&apos;re here to answer your questions and discuss pilot readiness.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-slate-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Get in touch
            </Link>
            <Link
              href="/knowledge-hub/case-studies"
              className="text-sm font-semibold text-slate-600 underline-offset-4 transition-colors hover:text-emerald-700 hover:underline"
            >
              View case studies →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
