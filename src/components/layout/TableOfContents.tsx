'use client';

import { useEffect, useState } from 'react';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents() {
  const [headings, setHeadings] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const article = document.querySelector('article');
    if (!article) return;

    const elements = article.querySelectorAll('h2, h3');
    const items: TocItem[] = [];
    const usedIds = new Set<string>();

    elements.forEach((el) => {
      let id =
        el.id ||
        el.textContent
          ?.toLowerCase()
          .replace(/[^a-zа-яё0-9]+/g, '-')
          .replace(/^-|-$/g, '') ||
        '';
      // De-duplicate IDs
      let baseId = id;
      let counter = 1;
      while (usedIds.has(id)) {
        id = `${baseId}-${counter++}`;
      }
      usedIds.add(id);
      el.id = id;

      items.push({
        id,
        text: el.textContent || '',
        level: el.tagName === 'H2' ? 2 : 3,
      });
    });
    setHeadings(items);

    // Scroll spy
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -80% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (headings.length === 0) return null;

  return (
    <nav className="w-[220px] flex-shrink-0 hidden xl:block">
      <div className="sticky top-20 py-6">
        <h4 className="text-xs font-semibold text-[#999DA5] uppercase tracking-wider mb-3 px-2">
          На этой странице
        </h4>
        <ul className="space-y-1">
          {headings.map((heading) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                className={`block py-1 text-sm transition-colors border-l-2 ${
                  heading.id === activeId
                    ? 'border-[#58C4DC] text-[#58C4DC]'
                    : 'border-transparent text-[#999DA5] hover:text-[#F5F6F7] hover:border-[#343A46]'
                } ${heading.level === 3 ? 'pl-6' : 'pl-3'}`}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById(heading.id)
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
