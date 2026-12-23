import type { ReactNode } from 'react';

interface SystemHeaderProps {
  tag: string;
  title: string;
  description: string;
  continuity?: ReactNode;
}

export default function SystemHeader({
  tag,
  title,
  description,
  continuity,
}: SystemHeaderProps) {
  return (
    <section className="border-b border-slate-200/70 bg-[#f7f7f4]">
      <div className="mx-auto max-w-5xl px-4 pb-14 pt-24 sm:px-6 lg:px-8 lg:pb-20 lg:pt-32">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
          {tag}
        </p>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          {description}
        </p>
        {continuity && (
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
            {continuity}
          </p>
        )}
      </div>
    </section>
  );
}
