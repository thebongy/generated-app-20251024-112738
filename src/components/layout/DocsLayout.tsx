import React from 'react';
import { Header } from '@/components/docs/Header';
import { SidebarNav } from '@/components/docs/SidebarNav';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { AIAssistant } from '@/components/ai/AIAssistant';
interface DocsLayoutProps {
  children: React.ReactNode;
}
export function DocsLayout({ children }: DocsLayoutProps) {
  const isMobile = useIsMobile();
  if (isMobile) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Navigation</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-72">
              <SidebarNav />
            </SheetContent>
          </Sheet>
        </Header>
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <AIAssistant />
      </div>
    );
  }
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel defaultSize={20} minSize={15} maxSize={25} className="min-w-[240px]">
            <div className="h-full overflow-y-auto">
              <SidebarNav />
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={80}>
            {children}
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
      <AIAssistant />
    </div>
  );
}