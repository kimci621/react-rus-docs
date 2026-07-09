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
  'describing-the-ui/your-first-component': () =>
    import('@/content/describing-the-ui/your-first-component.mdx'),
  'describing-the-ui/importing-exporting': () =>
    import('@/content/describing-the-ui/importing-exporting.mdx'),
  'describing-the-ui/writing-markup-with-jsx': () =>
    import('@/content/describing-the-ui/writing-markup-with-jsx.mdx'),
  'describing-the-ui/javascript-in-jsx': () =>
    import('@/content/describing-the-ui/javascript-in-jsx.mdx'),
  'describing-the-ui/passing-props': () =>
    import('@/content/describing-the-ui/passing-props.mdx'),
  'describing-the-ui/conditional-rendering': () =>
    import('@/content/describing-the-ui/conditional-rendering.mdx'),
  'describing-the-ui/rendering-lists': () =>
    import('@/content/describing-the-ui/rendering-lists.mdx'),
  'describing-the-ui/keeping-components-pure': () =>
    import('@/content/describing-the-ui/keeping-components-pure.mdx'),
  'describing-the-ui/your-ui-as-a-tree': () =>
    import('@/content/describing-the-ui/your-ui-as-a-tree.mdx'),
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
