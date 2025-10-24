import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cloud } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SearchCommand } from './SearchCommand';
interface HeaderProps {
  children?: React.ReactNode;
}
export function Header({ children }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center">
            <div className="flex items-center gap-4">
              {children}
              <Link to="/" className="flex items-center gap-2">
                <Cloud className="h-7 w-7 text-orange-500" />
                <span className="font-bold text-lg">AetherDocs</span>
                <span className="text-muted-foreground font-medium">AI Gateway</span>
              </Link>
            </div>
            <div className="flex flex-1 items-center justify-end space-x-4">
              <Button variant="outline" size="sm" onClick={() => setSearchOpen(true)}>
                Search...
              </Button>
              <ThemeToggle className="relative top-0 right-0" />
            </div>
          </div>
        </div>
      </header>
      <SearchCommand open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}