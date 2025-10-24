import { useParams, Navigate } from 'react-router-dom';
import { getPageBySlug, Page } from '@/lib/docs-content';
import { DocsLayout } from '@/components/layout/DocsLayout';
import { MarkdownRenderer } from '@/components/docs/MarkdownRenderer';
import { TableOfContents } from '@/components/docs/TableOfContents';
import { ScrollArea } from '@/components/ui/scroll-area';
export function DocsPage() {
  const { slug } = useParams<{ slug: string }>();
  const page = slug ? getPageBySlug(slug) : undefined;
  if (!page) {
    return <Navigate to="/404" replace />;
  }
  return (
    <DocsLayout>
      <div className="flex h-full">
        <ScrollArea className="flex-1 h-full">
          <main className="py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-display font-bold mb-4">{page.title}</h1>
              {page.description && <p className="text-xl text-muted-foreground mb-8">{page.description}</p>}
              <MarkdownRenderer content={page.content} />
            </div>
          </main>
        </ScrollArea>
        <TableOfContents content={page.content} />
      </div>
    </DocsLayout>
  );
}