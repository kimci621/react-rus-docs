import { SectionPage } from '@/types';
import { sections } from './sections';

export function getPageBySlug(section: string, slug: string): SectionPage | undefined {
  const sec = sections.find(s => s.slug === section);
  return sec?.pages.find(p => p.slug === slug);
}

export function getPrevNext(section: string, slug: string): {
  prev: SectionPage | null;
  next: SectionPage | null;
} {
  const page = getPageBySlug(section, slug);
  if (!page) return { prev: null, next: null };

  let prev: SectionPage | null = null;
  let next: SectionPage | null = null;

  if (page.prev) {
    prev = getPageBySlug(section, page.prev) || null;
  }
  if (page.next) {
    next = getPageBySlug(section, page.next) || null;
  }

  return { prev, next };
}

export function getAllSlugs(): { section: string; slug: string }[] {
  const slugs: { section: string; slug: string }[] = [];
  for (const section of sections) {
    for (const page of section.pages) {
      slugs.push({ section: section.slug, slug: page.slug });
    }
  }
  return slugs;
}
