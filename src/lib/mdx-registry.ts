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
  'adding-interactivity/responding-to-events': () =>
    import('@/content/adding-interactivity/responding-to-events.mdx'),
  'adding-interactivity/state-a-components-memory': () =>
    import('@/content/adding-interactivity/state-a-components-memory.mdx'),
  'adding-interactivity/render-and-commit': () =>
    import('@/content/adding-interactivity/render-and-commit.mdx'),
  'adding-interactivity/state-as-a-snapshot': () =>
    import('@/content/adding-interactivity/state-as-a-snapshot.mdx'),
  'adding-interactivity/queueing-state-updates': () =>
    import('@/content/adding-interactivity/queueing-state-updates.mdx'),
  'adding-interactivity/updating-objects-in-state': () =>
    import('@/content/adding-interactivity/updating-objects-in-state.mdx'),
  'adding-interactivity/updating-arrays-in-state': () =>
    import('@/content/adding-interactivity/updating-arrays-in-state.mdx'),
  'managing-state/reacting-to-input-with-state': () =>
    import('@/content/managing-state/reacting-to-input-with-state.mdx'),
  'managing-state/choosing-the-state-structure': () =>
    import('@/content/managing-state/choosing-the-state-structure.mdx'),
  'managing-state/sharing-state-between-components': () =>
    import('@/content/managing-state/sharing-state-between-components.mdx'),
  'managing-state/preserving-and-resetting-state': () =>
    import('@/content/managing-state/preserving-and-resetting-state.mdx'),
  'managing-state/extracting-state-logic-into-a-reducer': () =>
    import('@/content/managing-state/extracting-state-logic-into-a-reducer.mdx'),
  'managing-state/passing-data-deeply-with-context': () =>
    import('@/content/managing-state/passing-data-deeply-with-context.mdx'),
  'managing-state/scaling-up-with-reducer-and-context': () =>
    import('@/content/managing-state/scaling-up-with-reducer-and-context.mdx'),
  'escape-hatches/referencing-values-with-refs': () =>
    import('@/content/escape-hatches/referencing-values-with-refs.mdx'),
  'escape-hatches/manipulating-the-dom-with-refs': () =>
    import('@/content/escape-hatches/manipulating-the-dom-with-refs.mdx'),
  'escape-hatches/synchronizing-with-effects': () =>
    import('@/content/escape-hatches/synchronizing-with-effects.mdx'),
  'escape-hatches/you-might-not-need-an-effect': () =>
    import('@/content/escape-hatches/you-might-not-need-an-effect.mdx'),
  'escape-hatches/lifecycle-of-reactive-effects': () =>
    import('@/content/escape-hatches/lifecycle-of-reactive-effects.mdx'),
  'escape-hatches/separating-events-from-effects': () =>
    import('@/content/escape-hatches/separating-events-from-effects.mdx'),
  'escape-hatches/removing-effect-dependencies': () =>
    import('@/content/escape-hatches/removing-effect-dependencies.mdx'),
  'escape-hatches/reusing-logic-with-custom-hooks': () =>
    import('@/content/escape-hatches/reusing-logic-with-custom-hooks.mdx'),
};

export async function getMdxPage(
  section: string,
  slug: string
): Promise<ComponentType | null> {
  const key = `${section}/${slug}`;
  const loader = registry[key];
  if (!loader) {
    console.warn(`[MDX] No registry entry for: ${key}`);
    return null;
  }
  try {
    const mod = await loader();
    if (!mod || !mod.default) {
      console.warn(`[MDX] Module loaded but no default export for: ${key}`);
      return null;
    }
    return mod.default;
  } catch (err) {
    console.error(`[MDX] Failed to load: ${key}`, err);
    return null;
  }
}
