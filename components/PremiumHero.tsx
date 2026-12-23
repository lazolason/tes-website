'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '../lib/utils';
import { buttonVariants } from './ui/Button';
import { trackEvent, trackTechnicalAuditClick } from '@/lib/analytics';

export default function PremiumHero() {
    const technicalAuditHref = '/contact?topic=Technical%20Audit';

    return (
        <section className="relative overflow-hidden bg-slate-950 text-white">
            <Image
                src="/power-gen.webp"
                alt=""
                fill
                priority
                className="object-cover object-center opacity-20"
                sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/50" />

            <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pb-28 lg:pt-36">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                    TES · Thermal Efficiency Solution
                </p>

                <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Industrial cooling performance, reviewed. Evidence first.
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                    TES combines Mexel®432 chemistry, controlled dosing and performance
                    tracking for condenser and cooling-water systems in power generation,
                    mining, data centres and HVAC.
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                    We start from measurable thermodynamic baselines. Prior utility
                    RT&amp;D work is treated as technical evidence, and future deployments
                    are subject to site-specific verification.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                        href={technicalAuditHref}
                        className={cn(
                            buttonVariants({ size: 'lg' }),
                            'bg-white text-slate-900 hover:bg-slate-100'
                        )}
                        onClick={() => trackTechnicalAuditClick('hero')}
                    >
                        Request Technical Audit
                    </Link>
                    <Link
                        href="/mexel432"
                        className={cn(
                            buttonVariants({ variant: 'outline', size: 'lg' }),
                            'border-white/25 bg-transparent text-slate-100 hover:bg-white/10 hover:text-white'
                        )}
                        onClick={() =>
                            trackEvent('datasheet_click', {
                                event_category: 'engagement',
                                cta_location: 'hero',
                                destination: '/mexel432',
                            })
                        }
                    >
                        Mexel®432 Data Sheet
                    </Link>
                </div>
            </div>
        </section>
    );
}
