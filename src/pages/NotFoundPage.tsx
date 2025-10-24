import { getPageBySlug } from '@/lib/docs-content';
import { DocsLayout } from '@/components/layout/DocsLayout';
import { MarkdownRenderer } from '@/components/docs/MarkdownRenderer';
import { ScrollArea } from '@/components/ui/scroll-area';
export function NotFoundPage() {
    const page = getPageBySlug('404-page-not-found-cloudflare-ai-gateway-docs');
    if (!page) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <h1 className="text-6xl font-display font-bold">404</h1>
                    <p className="text-xl text-muted-foreground mt-4">Page Not Found</p>
                </div>
            </div>
        );
    }
    return (
        <DocsLayout>
            <ScrollArea className="h-full">
                <main className="py-10 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto">
                        <MarkdownRenderer content={page.content} />
                    </div>
                </main>
            </ScrollArea>
        </DocsLayout>
    );
}