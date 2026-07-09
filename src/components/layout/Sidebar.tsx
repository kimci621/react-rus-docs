'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { sections } from '@/lib/sections';
import { loadProgress, loadProgressFromLocalStorage } from '@/lib/progress';
import { ProgressMap } from '@/types';
import { Icon } from '@/components/ui/Icon';

export function Sidebar() {
  const pathname = usePathname();
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [progress, setProgress] = useState<ProgressMap>({});

  // Load progress from server + localStorage
  useEffect(() => {
    const local = loadProgressFromLocalStorage();
    loadProgress()
      .then((server) => {
        setProgress({ ...local, ...server });
      })
      .catch(() => {
        setProgress(local);
      });
  }, []);

  // Auto-expand current section
  useEffect(() => {
    const match = pathname.match(/^\/learn\/([^/]+)\/([^/]+)/);
    if (match) {
      setExpandedSections((prev) => new Set([...prev, match[1]]));
    }
  }, [pathname]);

  // Listen for progress changes from ProgressCheckbox
  useEffect(() => {
    const handler = (e: Event) => {
      const { pagePath, completed } = (e as CustomEvent).detail;
      setProgress((prev) => ({
        ...prev,
        [pagePath]: { completed, timestamp: new Date().toISOString() },
      }));
    };
    window.addEventListener('progress-changed', handler);
    return () => window.removeEventListener('progress-changed', handler);
  }, []);

  const toggleSection = useCallback((slug: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }, []);

  const isCurrentPage = (section: string, slug: string) =>
    pathname === `/learn/${section}/${slug}`;

  const isCompleted = (section: string, slug: string) =>
    progress[`/learn/${section}/${slug}`]?.completed === true;

  return (
    <aside className="w-[280px] flex-shrink-0 border-r border-[#343A46] h-[calc(100vh-56px)] sticky top-14 overflow-y-auto py-6 px-4 hidden lg:block">
      <nav>
        {sections.map((section) => (
          <div key={section.slug} className="mb-4">
            <button
              onClick={() => toggleSection(section.slug)}
              className="flex items-center justify-between w-full text-left py-1.5 px-2 rounded text-[#999DA5] text-xs font-semibold tracking-wider uppercase hover:text-[#F5F6F7] transition-colors cursor-pointer"
            >
              {section.title}
              <Icon
                name="chevron-down"
                size={12}
                className={`transition-transform duration-200 ${
                  expandedSections.has(section.slug) ? 'rotate-0' : '-rotate-90'
                }`}
              />
            </button>

            <div
              className={`overflow-hidden transition-all duration-250 ${
                expandedSections.has(section.slug)
                  ? 'max-h-[2000px] opacity-100'
                  : 'max-h-0 opacity-0'
              }`}
            >
              <ul className="mt-1 space-y-0.5">
                {section.pages.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={`/learn/${section.slug}/${page.slug}`}
                      className={`flex items-center gap-2 py-1.5 px-2 rounded text-sm transition-colors ${
                        isCurrentPage(section.slug, page.slug)
                          ? 'bg-[#58C4DC]/15 text-[#58C4DC] font-medium'
                          : 'text-[#999DA5] hover:text-[#F5F6F7] hover:bg-[#343A46]'
                      }`}
                    >
                      {isCompleted(section.slug, page.slug) ? (
                        <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[#4CAF50]/20 text-[#4CAF50] flex items-center justify-center">
                          <Icon name="check" size={10} />
                        </span>
                      ) : (
                        <span className="flex-shrink-0 w-4 h-4 rounded-full border border-[#343A46]" />
                      )}
                      <span className="truncate">{page.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
