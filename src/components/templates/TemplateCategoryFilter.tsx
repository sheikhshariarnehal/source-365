'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/utils/cn';

export const DEFAULT_TEMPLATE_CATEGORIES = [
  'All',
  'SaaS',
  'AI & Agents',
  'Landing Page',
  'Agency',
  'E-Commerce',
  'Portfolio',
  'Healthcare',
  'Restaurant & Food',
  'Architecture & Real Estate',
  'Fitness & Wellness',
  'Fintech & Banking',
  'Dashboard',
] as const;

export interface TemplateCategoryItem {
  /** Unique filter key/value (e.g. `'all'`, `'web-development'`, `'industry:Healthcare'`). */
  id: string;
  /** Display label rendered inside the pill button. */
  label: string;
}

export interface TemplateCategoryFilterProps {
  /** Simple list of category labels (used when `items` is not provided). Defaults to the 13 PrebuiltUI categories. */
  categories?: readonly string[];
  /** Structured category items with separate `id` and `label`. Takes precedence over `categories` when provided. */
  items?: readonly TemplateCategoryItem[];
  /** Controlled active category ID (or label when using `categories`). */
  activeCategory?: string;
  /** Default active category ID/label when used uncontrolled. Defaults to first item or `'All'`. */
  defaultCategory?: string;
  /** Callback fired when a category pill is clicked. Receives `item.id` (or the category string). */
  onCategoryChange?: (categoryId: string) => void;
  /** Number of categories visible before clicking "+N more". Defaults to `8`. */
  initialVisibleCount?: number;
  /** Whether extra categories start expanded. Defaults to `false`. */
  defaultExpanded?: boolean;
  /** Horizontal alignment of the pill row. Defaults to `'center'`. */
  align?: 'center' | 'start';
  /** Optional className for the outer wrapper. */
  className?: string;
}

/**
 * Category filter pill bar cloned from prebuiltui.com/react-templates.
 * Supports controlled or uncontrolled active state and collapsible "+N more" / "Show less" toggle.
 */
export function TemplateCategoryFilter({
  categories = DEFAULT_TEMPLATE_CATEGORIES,
  items,
  activeCategory,
  defaultCategory,
  onCategoryChange,
  initialVisibleCount = 8,
  defaultExpanded = false,
  align = 'center',
  className,
}: TemplateCategoryFilterProps) {
  const normalizedItems: readonly TemplateCategoryItem[] =
    items ?? categories.map((cat) => ({ id: cat, label: cat }));

  const fallbackDefault = defaultCategory ?? normalizedItems[0]?.id ?? 'All';
  const [internalActive, setInternalActive] = useState(fallbackDefault);
  const [expanded, setExpanded] = useState(defaultExpanded);

  const selectedCategory = activeCategory ?? internalActive;
  const hasMore = normalizedItems.length > initialVisibleCount;
  const hiddenCount = Math.max(0, normalizedItems.length - initialVisibleCount);

  const activeIsInHiddenSlice =
    hasMore &&
    normalizedItems.findIndex((item) => item.id === selectedCategory) >= initialVisibleCount;

  const isExpanded = expanded || activeIsInHiddenSlice;
  const visibleItems =
    isExpanded || !hasMore ? normalizedItems : normalizedItems.slice(0, initialVisibleCount);

  const handleSelect = (categoryId: string) => {
    if (activeCategory === undefined) {
      setInternalActive(categoryId);
    }
    onCategoryChange?.(categoryId);
  };

  return (
    <div
      className={cn(
        'mb-10 mt-4 flex items-center',
        align === 'start' ? 'justify-start' : 'justify-center',
        className,
      )}
    >
      <div
        className={cn(
          'flex flex-wrap items-center gap-2.5',
          align === 'start' ? 'justify-start' : 'justify-center px-2',
        )}
      >
        {visibleItems.map((item) => {
          const isActive = selectedCategory === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              aria-pressed={isActive}
              className={cn(
                'shrink-0 cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'border-zinc-900 bg-zinc-900 text-white shadow-sm dark:border-white dark:bg-white dark:text-zinc-900'
                  : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200',
              )}
            >
              {item.label}
            </button>
          );
        })}

        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-dashed border-zinc-300 bg-zinc-50/80 px-3.5 py-2 text-sm font-medium text-zinc-600 transition-all duration-200 hover:border-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:text-zinc-200"
          >
            <span>{isExpanded ? 'Show less' : `+${hiddenCount} more`}</span>
            {isExpanded ? (
              <ChevronUp className="size-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="size-3.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
