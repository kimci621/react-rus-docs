import { ComponentType } from 'react';

/**
 * Static registry mapping (section/slug) → MDX page component.
 * Each entry must be manually added (or auto-generated) when a new MDX file is created.
 */
const registry: Record<string, () => Promise<{ default: ComponentType }>> = {
  'get-started/quick-start': () =>
    import('@/content/get-started/quick-start.mdx'),
  'get-started/installation': () =>
    import('@/content/get-started/installation.mdx'),
  'get-started/editor-setup': () =>
    import('@/content/get-started/editor-setup.mdx'),
  'get-started/react-devtools': () =>
    import('@/content/get-started/react-devtools.mdx'),
};

export async function getMdxPage(
  section: string,
  slug: string
): Promise<ComponentType | null> {
  const key = `${section}/${slug}`;
  const loader = registry[key];
  if (!loader) return null;
  try {
    const mod = await loader();
    return mod.default;
  } catch {
    return null;
  }
}
