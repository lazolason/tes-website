'use client';

import { cn } from '@/lib/utils';
import FadeIn from '@/components/FadeIn';

interface SectionHeadingProps {
    tag?: string;
    title: string;
    description?: string;
    centered?: boolean;
    className?: string;
    dark?: boolean;
    /** Use h1 when this heading is the page's main heading. */
    titleAs?: 'h1' | 'h2';
}

export default function SectionHeading({
    tag,
    title,
    description,
    centered = false,
    className,
    dark = false,
    titleAs: TitleTag = 'h2',
}: SectionHeadingProps) {
    return (
        <FadeIn>
            <div
                className={cn(
                    'mb-10 lg:mb-12',
                    centered && 'text-center',
                    className
                )}
            >
                {tag && (
                    <p
                        className={cn(
                            'text-xs font-semibold uppercase tracking-[0.16em]',
                            dark ? 'text-emerald-300' : 'text-emerald-700'
                        )}
                    >
                        {tag}
                    </p>
                )}
                <TitleTag
                    className={cn(
                        'mt-3 text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl',
                        dark ? 'text-white' : 'text-slate-900'
                    )}
                >
                    {title}
                </TitleTag>
                {description && (
                    <p
                        className={cn(
                            'mt-4 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8',
                            centered ? 'mx-auto' : 'mr-auto',
                            dark ? 'text-slate-300' : 'text-slate-600'
                        )}
                    >
                        {description}
                    </p>
                )}
            </div>
        </FadeIn>
    );
}
