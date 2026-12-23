
export function IndustryGridSkeleton() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="animate-pulse">
                <div className="h-3 w-24 rounded bg-slate-200" />
                <div className="mt-4 h-9 w-2/3 max-w-md rounded bg-slate-200" />
                <div className="mt-4 h-4 w-1/2 max-w-sm rounded bg-slate-100" />
            </div>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                        <div className="aspect-[4/3] rounded-xl bg-slate-100" />
                        <div className="mt-5 h-3 w-24 rounded bg-slate-200" />
                        <div className="mt-3 h-5 w-40 rounded bg-slate-200" />
                        <div className="mt-3 h-4 w-full rounded bg-slate-100" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export function ProcessSkeleton() {
    return (
        <div className="border-t border-slate-200/70 bg-white py-16 lg:py-24">
            <div className="mx-auto max-w-6xl px-4 animate-pulse sm:px-6 lg:px-8">
                <div className="h-3 w-24 rounded bg-slate-200" />
                <div className="mt-4 h-9 w-80 rounded bg-slate-200" />
                <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-32 rounded-lg border-t border-slate-200 bg-[#f7f7f4]" />
                    ))}
                </div>
            </div>
        </div>
    );
}

export function DashboardSkeleton() {
    return (
        <div className="h-[460px] w-full animate-pulse rounded-2xl border border-slate-200 bg-white p-8">
            <div className="h-6 w-56 rounded bg-slate-200" />
            <div className="mt-3 h-4 w-72 rounded bg-slate-100" />
            <div className="mt-8 h-56 rounded-lg bg-slate-100" />
        </div>
    );
}

export function CTASkeleton() {
    return (
        <section className="border-t border-slate-200/70 bg-[#f7f7f4] py-16 lg:py-24">
            <div className="mx-auto max-w-5xl animate-pulse px-4 sm:px-6 lg:px-8">
                <div className="h-3 w-20 rounded bg-slate-200" />
                <div className="mt-4 h-9 w-80 max-w-full rounded bg-slate-200" />
                <div className="mt-4 h-4 w-96 max-w-full rounded bg-slate-100" />
            </div>
        </section>
    );
}
