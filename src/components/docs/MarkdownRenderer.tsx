import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeRaw from 'rehype-raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Link as RouterLink } from 'react-router-dom';
import { LinkIcon } from 'lucide-react';
interface MarkdownRendererProps {
  content: string;
}
export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-display prose-a:text-orange-600 hover:prose-a:text-orange-500 prose-blockquote:border-orange-500 prose-code:text-orange-600 prose-code:font-mono prose-code:before:content-[''] prose-code:after:content-['']">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug, [rehypeAutolinkHeadings, {
          behavior: 'append',
          properties: {
            className: ['opacity-0', 'group-hover:opacity-100', 'ml-2'],
            'aria-hidden': 'true',
            tabIndex: -1
          },
          content: () => [<LinkIcon key="icon" className="h-4 w-4" />]
        }]]}
        components={{
          h1: ({ node, ...props }) => <h1 className="group" {...props} />,
          h2: ({ node, ...props }) => <h2 className="group" {...props} />,
          h3: ({ node, ...props }) => <h3 className="group" {...props} />,
          h4: ({ node, ...props }) => <h4 className="group" {...props} />,
          a: ({ node, href, ...props }) => {
            if (href && (href.startsWith('/') || href.startsWith('#'))) {
              return <RouterLink to={href} {...props} />;
            }
            return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
          },
          code({ node, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '');
            return match ? (
              <SyntaxHighlighter
                style={vscDarkPlus as any}
                language={match[1]}
                PreTag="div"
              >
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
            ) : (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}