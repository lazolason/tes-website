import { PROCESS_STEPS } from '@/lib/data';

export default function ModernProcess() {
    return (
        <section className="border-t border-slate-200/70 bg-white py-16 lg:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
                        Methodology
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                        A disciplined review loop.
                    </h2>
                    <p className="mt-4 text-base leading-7 text-slate-600">
                        Each intervention stays tied to baseline data, dosing records and
                        measured performance indicators.
                    </p>
                </div>

                <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
                    {PROCESS_STEPS.map((step) => (
                        <li key={step.number} className="flex gap-5 border-t border-slate-200 pt-5">
                            <span className="text-sm font-semibold tabular-nums text-emerald-700">
                                {step.number}
                            </span>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                                    {step.subtitle}
                                </p>
                                <h3 className="mt-1 text-lg font-semibold tracking-tight text-slate-900">
                                    {step.title}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                    {step.detail}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
