"use client";

import Link from "next/link";
import { buttonVariants } from "./ui/Button";
import { cn } from "../lib/utils";
import { trackEvent, trackTechnicalAuditClick } from "@/lib/analytics";

export default function CTASection() {
  const technicalAuditHref = "/contact?topic=Technical%20Audit";

  return (
    <section className="border-t border-slate-200/70 bg-[#f7f7f4] py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
              Next step
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Start with a measured baseline.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Engage TES with a structured baseline, controlled dosing and
              verification-ready reporting.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <Link
              href={technicalAuditHref}
              className={cn(buttonVariants({ size: "lg" }), "shadow-none")}
              onClick={() => trackTechnicalAuditClick("cta_section")}
            >
              Request Technical Audit
            </Link>
            <Link
              href="/knowledge-hub/case-studies"
              className="text-sm font-semibold text-slate-600 underline-offset-4 hover:text-emerald-700 hover:underline"
              onClick={() =>
                trackEvent("case_studies_click", {
                  event_category: "engagement",
                  cta_location: "cta_section",
                  destination: "/knowledge-hub/case-studies",
                })
              }
            >
              View case studies
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-slate-200 pt-6 text-sm text-slate-600">
          <a
            href="mailto:info@mexelenergysustain.com"
            className="font-medium hover:text-emerald-700"
            onClick={() =>
              trackEvent("email_click", {
                event_category: "engagement",
                cta_location: "cta_section",
                destination: "mailto:info@mexelenergysustain.com",
              })
            }
          >
            info@mexelenergysustain.com
          </a>
          <span>South Africa | Global</span>
        </div>
      </div>
    </section>
  );
}
