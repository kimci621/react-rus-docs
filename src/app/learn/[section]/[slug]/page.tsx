import { notFound } from 'next/navigation';
import { getPageBySlug, getPrevNext, getAllSlugs } from '@/lib/content';
import { getMdxPage } from '@/lib/mdx-registry';
import { PrevNext } from '@/components/layout/PrevNext';
import { ProgressCheckbox } from '@/components/content/ProgressCheckbox';

interface PageProps {
  params: Promise<{ section: string; slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs();
}

export default async function LearnPage({ params }: PageProps) {
  const { section, slug } = await params;
  const page = getPageBySlug(section, slug);

  if (!page) {
    notFound();
  }

  const { prev, next } = getPrevNext(section, slug);
  const pagePath = `/learn/${section}/${slug}`;

  const Content = await getMdxPage(section, slug);

  if (!Content) {
    return (
      <>
        <h1 className="text-3xl font-bold text-[#F5F6F7] mb-4">{page.title}</h1>
        <p className="text-[#999DA5]">
          Контент для этой страницы находится в разработке. Скоро здесь появится
          полный перевод с интерактивными примерами и тестами.
        </p>
        <PrevNext prev={prev} next={next} />
        <ProgressCheckbox pagePath={pagePath} />
      </>
    );
  }

  return (
    <>
      <Content />
      <PrevNext prev={prev} next={next} />
      <ProgressCheckbox pagePath={pagePath} />
    </>
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { section, slug } = await params;
  const page = getPageBySlug(section, slug);
  return {
    title: page ? `${page.title} — React Документация` : 'Страница не найдена',
  };
}
