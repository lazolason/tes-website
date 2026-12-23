import Link from "next/link";

interface ProtocolCTAProps {
  title: string;
  description: string;
  topic: string;
  buttonLabel?: string;
}

export default function ProtocolCTA({
  title,
  description,
  topic,
  buttonLabel = "Request pack",
}: ProtocolCTAProps) {
  const href = `/contact?topic=${encodeURIComponent(topic)}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-[#f7f7f4] p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {description}
          </p>
        </div>
        <Link
          href={href}
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
        >
          {buttonLabel}
        </Link>
      </div>
    </div>
  );
}
