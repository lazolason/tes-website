"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { solutions, industries, knowledgeHub } from '@/lib/navigation';
import { buttonVariants } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { trackTechnicalAuditClick } from '@/lib/analytics';

const dropdowns = [
  { id: 'solutions', label: 'Solutions', items: solutions },
  { id: 'industries', label: 'Industries', items: industries },
  { id: 'knowledge', label: 'Knowledge Hub', items: knowledgeHub },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const technicalAuditHref = '/contact?topic=Technical%20Audit';

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDropdown(null);
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <nav ref={navRef} aria-label="Main navigation" className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between md:h-16">
          <div className="flex items-center">
            <Link
              href="/"
              className="flex-shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              onClick={() => setIsOpen(false)}
            >
              <Image
                src="/logonew.svg"
                alt="Mexel Energy Sustain - TES Cooling Water Efficiency Solutions"
                width={320}
                height={80}
                priority
                className="h-9 w-auto object-contain transition-opacity hover:opacity-90 md:h-10"
                style={{ width: 'auto' }}
              />
            </Link>
          </div>

          <div className="hidden items-center gap-7 md:flex">
            <Link href="/" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
              Home
            </Link>
            <Link href="/mexel432" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
              Mexel®432
            </Link>

            {dropdowns.map((dropdown) => (
              <div
                key={dropdown.id}
                className="relative"
                onMouseLeave={() => setActiveDropdown(null)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setActiveDropdown(null);
                  }
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleDropdown(dropdown.id)}
                  onMouseEnter={() => setActiveDropdown(dropdown.id)}
                  className="flex items-center gap-1 rounded text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  aria-expanded={activeDropdown === dropdown.id}
                  aria-haspopup="true"
                >
                  {dropdown.label} <ChevronDown className="h-3.5 w-3.5" />
                </button>
                <div
                  className={`absolute left-0 top-full w-64 origin-top pt-3 transition-all duration-150 ease-out ${
                    activeDropdown === dropdown.id
                      ? 'visible scale-100 opacity-100'
                      : 'invisible scale-95 opacity-0'
                  }`}
                >
                  <div className="rounded-xl border border-white/10 bg-slate-950 p-2 shadow-xl shadow-black/20">
                    {dropdown.items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                        onClick={() => setActiveDropdown(null)}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <Link href="/contact" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
              Contact
            </Link>
          </div>

          <div className="hidden md:block">
            <Link
              href={technicalAuditHref}
              className={cn(buttonVariants(), "bg-white text-slate-900 hover:bg-slate-100")}
              onClick={() => trackTechnicalAuditClick('navbar_desktop')}
            >
              Request Technical Audit
            </Link>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-300 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">{isOpen ? "Close main menu" : "Open main menu"}</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="max-h-[calc(100vh-3.5rem)] overflow-y-auto border-t border-white/10 bg-slate-950 md:hidden" id="mobile-menu">
          <div className="space-y-1 px-4 pb-6 pt-3">
            <Link
              href="/"
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-200 hover:bg-white/5 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/mexel432"
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-200 hover:bg-white/5 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Mexel®432
            </Link>

            {dropdowns.map((dropdown) => (
              <div key={dropdown.id} className="px-3 py-3">
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {dropdown.label}
                </div>
                <div className="mt-2 space-y-1 border-l border-white/10 pl-3">
                  {dropdown.items.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <Link
              href="/contact"
              className="block rounded-lg px-3 py-2 text-base font-medium text-slate-200 hover:bg-white/5 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>

            <div className="mt-4 px-3">
              <Link
                href={technicalAuditHref}
                className={cn(buttonVariants(), "flex w-full items-center justify-center bg-white py-3 text-slate-900 hover:bg-slate-100")}
                onClick={() => {
                  trackTechnicalAuditClick('navbar_mobile');
                  setIsOpen(false);
                }}
              >
                Request Technical Audit
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
