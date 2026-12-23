import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { industries, solutions } from '@/lib/navigation';

const navigation = {
  solutions,
  industries,
  company: [
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy & Legal', href: '/legal' },
  ],
  social: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/mexel-energy-sustain/',
      icon: (props: React.SVGProps<SVGSVGElement>) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ],
};

const columns = [
  { title: 'Solutions', items: navigation.solutions },
  { title: 'Industries', items: navigation.industries },
  { title: 'Company', items: navigation.company },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.1fr_2fr]">
          <div>
            <Image
              src="/logonew.svg"
              alt="Mexel Energy Sustain"
              width={196}
              height={56}
              className="h-9 w-auto object-contain"
            />
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
              Evidence-led cooling-water and condenser-performance improvement.
            </p>
            <div className="mt-5 flex space-x-5">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-400 transition-colors hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {column.title}
                </h3>
                <ul role="list" className="mt-3 space-y-2.5">
                  {column.items.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm leading-6 text-slate-400 transition-colors hover:text-white"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs leading-5 text-slate-500">
            &copy; {new Date().getFullYear()} Mexel Energy Sustain Pty Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
