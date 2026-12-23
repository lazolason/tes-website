import { buildMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import PremiumHero from "../components/PremiumHero";
import {
  IndustryGridSkeleton,
  ProcessSkeleton,
  DashboardSkeleton,
  CTASkeleton
} from "../components/skeletons/HomeSkeletons";

// Lazy load below-the-fold components for better initial page load
const LiveDashboard = dynamic(() => import("../components/LiveDashboard"), {
  loading: () => <DashboardSkeleton />,
});

const VisualIndustryGrid = dynamic(() => import("../components/VisualIndustryGrid"), {
  loading: () => <IndustryGridSkeleton />,
});

const ModernProcess = dynamic(() => import("../components/ModernProcess"), {
  loading: () => <ProcessSkeleton />,
});

const CTASection = dynamic(() => import("../components/CTASection"), {
  loading: () => <CTASkeleton />,
});

const homeSocialImage = {
  url: "/og/home.png",
  width: 1200,
  height: 630,
  alt: "Mexel Energy Sustain homepage social preview",
};

export const metadata: Metadata = buildMetadata({
  title: "Mexel®432 | Cooling-Water Efficiency Solutions",
  description: "Mexel®432 supports evidence-led condenser-performance and cooling-water efficiency reviews using thermodynamic baselines.",
  path: "/",
  socialTitle: "Mexel®432 | Cooling-Water Efficiency Solutions",
  socialDescription: "Mexel®432 supports evidence-led condenser-performance and cooling-water efficiency reviews using thermodynamic baselines.",
  image: homeSocialImage,
});

export default function Home() {
  return (
    <main className="flex flex-col">
      {/* 1. HOOK: Flagship Hero with Problem/Solution Visuals */}
      <PremiumHero />

      {/* 2. CONTEXT: Visual Industry Solutions */}
      <VisualIndustryGrid />

      {/* 3. PROOF: Illustrative performance view */}
      <section className="border-t border-slate-200/70 bg-[#f7f7f4] py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
              Illustrative scenario
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              See the TES review loop in action.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Illustrative demonstration of how TR and TTD can be tracked through a baseline,
              intervention and review window using station data.
            </p>
          </div>
          <div className="mt-8">
            <LiveDashboard />
          </div>
        </div>
      </section>

      {/* 4. MECHANISM: The Disciplined 4-Step Process */}
      <ModernProcess />

      {/* 5. ACTION: Final CTA Section */}
      <CTASection />
    </main>
  );
}
