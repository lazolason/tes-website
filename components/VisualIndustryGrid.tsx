import Image from 'next/image';
import Link from 'next/link';

const industries = [
    {
        title: 'Power & Energy',
        subtitle: 'Condenser performance',
        image: '/power-gen.webp',
        href: '/industries/power-energy',
        ctaLabel: 'Explore Power & Energy',
        description:
            'Condenser performance reviews for wet-cooled units, tracking back-pressure, TTD and fouling indicators.',
    },
    {
        title: 'Mining & Smelters',
        subtitle: 'Process cooling',
        image: '/mining-vertical.webp',
        href: '/industries/mining',
        ctaLabel: 'Explore Mining',
        description:
            'Process cooling continuity for high-solids, variable-load circuits in mines and concentrators.',
    },
    {
        title: 'HVAC & Data Centres',
        subtitle: 'Critical cooling',
        image: '/hvac-vertical.webp',
        href: '/industries/hvac-data-centers',
        ctaLabel: 'Explore HVAC',
        description:
            'Fouling and efficiency reviews for data-centre chillers and commercial cooling loops.',
    },
];

export default function VisualIndustryGrid() {
    return (
        <section className="border-b border-slate-200/70 bg-white py-16 lg:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
                        Where TES fits
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                        Built around the cooling circuit.
                    </h2>
                    <p className="mt-4 text-base leading-7 text-slate-600">
                        A disciplined baseline, intervention and review loop for critical
                        cooling-water systems.
                    </p>
                </div>

                <div className="mt-10 grid gap-10 md:grid-cols-3">
                    {industries.map((industry) => (
                        <Link key={industry.title} href={industry.href} className="group block">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                                <Image
                                    src={industry.image}
                                    alt=""
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                            </div>
                            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">
                                {industry.subtitle}
                            </p>
                            <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
                                {industry.title}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                {industry.description}
                            </p>
                            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-900 transition-colors group-hover:text-emerald-700">
                                {industry.ctaLabel}
                                <span aria-hidden="true">→</span>
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
