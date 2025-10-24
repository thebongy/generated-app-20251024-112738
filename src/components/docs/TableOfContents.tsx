import React, { useState, useEffect, useMemo } from 'react';
import { slugify } from '@/lib/utils';
import { cn } from '@/lib/utils';
interface Heading {
  level: number;
  text: string;
  slug: string;
}
interface TableOfContentsProps {
  content: string;
}
export function TableOfContents({ content }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const headings = useMemo(() => {
    const headingLines = content.match(/^#+\s+.*/gm) || [];
    return headingLines.map(line => {
      const level = (line.match(/^#+/) || [''])[0].length;
      const text = line.replace(/^#+\s+/, '').trim();
      const slug = slugify(text);
      return { level, text, slug };
    }).filter(h => h.level === 2 || h.level === 3);
  }, [content]);
  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: `0% 0% -80% 0%` }
    );
    // We need to delay the observation until after the markdown has been rendered
    // and the elements are available in the DOM.
    const timeoutId = setTimeout(() => {
      const elements = headings.map(h => document.getElementById(h.slug)).filter(Boolean);
      elements.forEach(el => el && observer.observe(el));
    }, 100); // A short delay is usually sufficient
    return () => {
      clearTimeout(timeoutId);
      const elements = headings.map(h => document.getElementById(h.slug)).filter(Boolean);
      elements.forEach(el => el && observer.unobserve(el));
    };
  }, [headings]);
  if (headings.length === 0) {
    return null;
  }
  return (
    <aside className="sticky top-20 hidden lg:block w-64 flex-shrink-0">
      <div className="p-4">
        <h3 className="text-sm font-semibold mb-4">On this page</h3>
        <ul className="space-y-2 text-sm">
          {headings.map(heading => (
            <li key={heading.slug} style={{ paddingLeft: `${(heading.level - 2) * 1}rem` }}>
              <a
                href={`#${heading.slug}`}
                className={cn(
                  'block transition-colors',
                  activeId === heading.slug
                    ? 'text-primary font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}