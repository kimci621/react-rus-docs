'use client';

import { Sandpack, SandpackProps } from '@codesandbox/sandpack-react';

const customTheme = {
  colors: {
    surface1: '#232326',
    surface2: '#2B2B30',
    surface3: '#343A46',
    clickable: '#999DA5',
    base: '#F5F6F7',
    disabled: '#555',
    hover: '#444C58',
    accent: '#58C4DC',
    error: '#EF5350',
    errorSurface: '#2B2B30',
  },
  syntax: {
    plain: '#F5F6F7',
    comment: '#6A737D',
    keyword: '#58C4DC',
    tag: '#E06C75',
    punctuation: '#999DA5',
    definition: '#D19A66',
    property: '#61AFEF',
    static: '#D19A66',
    string: '#98C379',
  },
  font: {
    body: '"Source Code Pro", "Fira Code", monospace',
    mono: '"Source Code Pro", "Fira Code", monospace',
    size: '14px',
    lineHeight: '1.5',
  },
};

interface SandpackBlockProps {
  files?: SandpackProps['files'];
  template?: SandpackProps['template'];
}

export function SandpackBlock({
  files,
  template = 'react',
}: SandpackBlockProps) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-[#343A46]">
      <Sandpack
        template={template}
        files={files}
        theme={customTheme}
        options={{
          showNavigator: true,
          showTabs: true,
          showLineNumbers: true,
          showInlineErrors: true,
          editorWidthPercentage: 50,
          resizablePanels: true,
        }}
      />
    </div>
  );
}
