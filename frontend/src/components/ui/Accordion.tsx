import { useState, useCallback } from 'react';
import { clsx } from 'clsx';
import { Icon } from './Icon';
import type { ReactNode } from 'react';

interface AccordionItem {
  id: string;
  trigger: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultExpanded?: string[];
  className?: string;
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultExpanded = [],
  className,
}: AccordionProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(defaultExpanded)
  );

  const toggleItem = useCallback(
    (id: string) => {
      setExpandedItems((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          if (!allowMultiple) {
            next.clear();
          }
          next.add(id);
        }
        return next;
      });
    },
    [allowMultiple]
  );

  return (
    <div className={clsx('divide-y divide-gray-200', className)}>
      {items.map((item) => {
        const isExpanded = expandedItems.has(item.id);
        const contentId = `accordion-content-${item.id}`;
        const triggerId = `accordion-trigger-${item.id}`;

        return (
          <div key={item.id} className="py-4">
            <button
              id={triggerId}
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isExpanded}
              aria-controls={contentId}
              className={clsx(
                'flex w-full items-center justify-between text-left',
                'font-semibold text-gray-900 hover:text-brand',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-lg'
              )}
            >
              <span className="pr-4">{item.trigger}</span>
              <Icon
                name={isExpanded ? 'chevronUp' : 'chevronDown'}
                size="sm"
                className={clsx(
                  'flex-shrink-0 transition-transform duration-200',
                  isExpanded && 'rotate-180'
                )}
              />
            </button>
            <div
              id={contentId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isExpanded}
              className={clsx(
                'mt-4 text-gray-600',
                !isExpanded && 'hidden'
              )}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
