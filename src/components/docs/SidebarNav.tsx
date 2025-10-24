import { NavLink, useLocation } from 'react-router-dom';
import { navigation, NavGroup, NavItem } from '@/lib/docs-content';
import { cn } from '@/lib/utils';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronRight } from 'lucide-react';
import React from 'react';
export function SidebarNav() {
  const location = useLocation();
  const renderNavItem = (item: NavItem) => (
    <li key={item.slug}>
      <NavLink
        to={`/docs/${item.slug}`}
        className={({ isActive }) =>
          cn(
            'block w-full rounded-md px-3 py-2 text-sm transition-colors',
            isActive
              ? 'bg-primary/10 text-primary font-semibold'
              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
          )
        }
      >
        {item.title}
      </NavLink>
    </li>
  );
  const renderNavGroup = (group: NavGroup) => {
    const isActive = group.items.some(item => location.pathname.endsWith(item.slug));
    return (
      <li key={group.title}>
        <Collapsible defaultOpen={isActive}>
          <CollapsibleTrigger className="group flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground">
            {group.title}
            <ChevronRight className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-90" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="ml-4 mt-2 space-y-1 border-l pl-4">
              {group.items.map(renderNavItem)}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      </li>
    );
  };
  return (
    <nav className="p-4">
      <ul className="space-y-2">
        {navigation.map(item =>
          'items' in item ? renderNavGroup(item) : renderNavItem(item)
        )}
      </ul>
    </nav>
  );
}