'use client';

import Link from 'next/link';
import { SectionPage } from '@/types';
import { Icon } from '@/components/ui/Icon';

interface PrevNextProps {
  prev: SectionPage | null;
  next: SectionPage | null;
}

export function PrevNext({ prev, next }: PrevNextProps) {
  return (
    <nav className="flex justify-between items-start pt-8 mt-8 border-t border-[#343A46] gap-4">
      {prev ? (
        <Link
          href={`/learn/${prev.section}/${prev.slug}`}
          className="group flex flex-col items-start text-left max-w-[48%]"
        >
          <span className="text-xs text-[#999DA5] mb-1 flex items-center gap-1">
            <Icon name="arrow-left" size={12} />
            Предыдущая
          </span>
          <span className="text-[#58C4DC] group-hover:text-[#73D2E6] transition-colors text-sm font-medium">
            {prev.title}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          href={`/learn/${next.section}/${next.slug}`}
          className="group flex flex-col items-end text-right max-w-[48%]"
        >
          <span className="text-xs text-[#999DA5] mb-1 flex items-center gap-1">
            Следующая
            <Icon name="arrow-right" size={12} />
          </span>
          <span className="text-[#58C4DC] group-hover:text-[#73D2E6] transition-colors text-sm font-medium">
            {next.title}
          </span>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
