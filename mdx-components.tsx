import type { MDXComponents } from 'mdx/types';
import { SandpackBlock } from '@/components/content/SandpackBlock';
import { QuizBlock } from '@/components/content/QuizBlock';
import { EdgeCaseBlock } from '@/components/content/EdgeCaseBlock';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children, ...props }) => (
      <h1 className="text-3xl font-bold text-[#F5F6F7] mt-8 mb-4" {...props}>
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2 className="text-2xl font-bold text-[#F5F6F7] mt-8 mb-3" {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 className="text-xl font-semibold text-[#F5F6F7] mt-6 mb-2" {...props}>
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p className="text-[#999DA5] leading-relaxed mb-4" {...props}>
        {children}
      </p>
    ),
    ul: ({ children, ...props }) => (
      <ul className="list-disc pl-6 text-[#999DA5] space-y-1 mb-4" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol className="list-decimal pl-6 text-[#999DA5] space-y-1 mb-4" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li className="text-[#999DA5]" {...props}>
        {children}
      </li>
    ),
    a: ({ children, href, ...props }) => (
      <a
        href={href}
        className="text-[#58C4DC] hover:underline"
        {...props}
      >
        {children}
      </a>
    ),
    pre: ({ children, ...props }) => (
      <pre
        className="bg-[#161618] rounded-lg p-4 mb-4 overflow-x-auto text-sm"
        {...props}
      >
        {children}
      </pre>
    ),
    code: ({ children, ...props }) => (
      <code className="font-mono text-sm text-[#F5F6F7]" {...props}>
        {children}
      </code>
    ),
    strong: ({ children, ...props }) => (
      <strong className="text-[#F5F6F7] font-semibold" {...props}>
        {children}
      </strong>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote
        className="border-l-2 border-[#FFA726] bg-[#232326] rounded-r p-3 my-4 text-[#999DA5] text-sm"
        {...props}
      >
        {children}
      </blockquote>
    ),
    SandpackBlock,
    QuizBlock,
    EdgeCaseBlock,
    ...components,
  };
}
