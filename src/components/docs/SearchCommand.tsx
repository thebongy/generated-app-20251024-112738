import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { docs } from '@/lib/docs-content';
import { FileText } from 'lucide-react';
interface SearchCommandProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
export function SearchCommand({ open, onOpenChange }: SearchCommandProps) {
  const navigate = useNavigate();
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [onOpenChange, open]);
  const runCommand = (command: () => unknown) => {
    onOpenChange(false);
    command();
  };
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search documentation..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Documentation">
          {docs.filter(doc => doc.slug !== '404-page-not-found').map((doc) => (
            <CommandItem
              key={doc.slug}
              value={doc.title}
              onSelect={() => runCommand(() => navigate(`/docs/${doc.slug}`))}
            >
              <FileText className="mr-2 h-4 w-4" />
              <span>{doc.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}