import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface TemplateTechItem {
  /** Short identifier (e.g. `'nextjs'`, `'reactjs'`, `'html'`). Used for `title` and fallback `alt`. */
  name: string;
  /** Image source URL for the tech stack icon. */
  iconSrc?: string;
  /** Optional custom icon node if not using `iconSrc`. */
  icon?: ReactNode;
  /** Image alt text. Defaults to `name`. */
  alt?: string;
  /** Hover tooltip text (e.g. `'Available in Next.js'`). */
  tooltip?: string;
}

export interface TemplateCardProps {
  /** Template card heading. */
  title: string;
  /** Short description (clamped to 3 lines). */
  description: string;
  /** Preview mockup image URL. */
  imageSrc: string;
  /** Preview image alt text. Defaults to `title`. */
  imageAlt?: string;
  /** Tech stack badges rendered below the description. */
  techStack?: TemplateTechItem[];
  /** URL for the secondary "View Details" button. */
  detailsHref?: string;
  /** Label for the secondary button. Defaults to `'View Details'`. */
  detailsLabel?: string;
  /** URL for the primary "Live Demo" button. When omitted (and no `onLiveDemoClick`), the button is hidden. */
  liveDemoHref?: string;
  /** Label for the primary button. Defaults to `'Live Demo'`. */
  liveDemoLabel?: string;
  /** Optional anchor ID for `#slug` linking on the card and title. */
  id?: string;
  /** Show the pink-to-yellow Premium ribbon. Defaults to `false`. */
  isPremium?: boolean;
  /** Text inside the ribbon when `isPremium` is `true`. Defaults to `'Premium'`. */
  badgeText?: string;
  /** Optional click handler for "View Details" when used without `detailsHref`. */
  onDetailsClick?: () => void;
  /** Optional click handler for "Live Demo" when used without `liveDemoHref`. */
  onLiveDemoClick?: () => void;
  /** Optional className for the outer card container. */
  className?: string;
}

/**
 * Horizontal showcase template card cloned from prebuiltui.com/react-templates.
 * Includes responsive Premium swallowtail/corner ribbon, tech stack pills with tooltips,
 * View Details + Live Demo pill buttons, and 2-column preview image area.
 */
export function TemplateCard({
  title,
  description,
  imageSrc,
  imageAlt,
  techStack = [],
  detailsHref = '#',
  detailsLabel = 'View Details',
  liveDemoHref,
  liveDemoLabel = 'Live Demo',
  id,
  isPremium = false,
  badgeText = 'Premium',
  onDetailsClick,
  onLiveDemoClick,
  className,
}: TemplateCardProps) {
  const titleNode = (
    <h3 className="!text-xl !leading-7 font-semibold text-zinc-900 dark:text-white">
      {title}
    </h3>
  );

  const showLiveDemo = Boolean(liveDemoHref || onLiveDemoClick);

  return (
    <div
      id={id}
      className={cn(
        'relative mx-auto mt-12 grid max-w-5xl scroll-mt-30 grid-cols-1 items-center rounded-xl bg-gray-100/70 max-lg:overflow-hidden md:grid-cols-3 dark:bg-zinc-800',
        className,
      )}
    >
      {isPremium && (
        <>
          {/* Desktop (>= lg) swallowtail ribbon */}
          <span className="bg-linear-to-r from-pink-500 to-yellow-500 absolute top-6 left-0 hidden py-1.5 pr-8 pl-6 text-sm font-medium text-white uppercase [clip-path:polygon(0_0,100%_0,calc(100%-16px)_50%,100%_100%,0_100%)] lg:inline-block">
            {badgeText}
          </span>

          {/* Tablet/Mobile (< lg) diagonal corner ribbon */}
          <div className="bg-linear-to-r from-pink-500 to-yellow-500 absolute top-5 -left-12 flex -rotate-45 items-center justify-center px-12 py-0.5 lg:hidden">
            <span className="text-sm font-medium tracking-wider text-white uppercase">
              {badgeText}
            </span>
          </div>
        </>
      )}

      {/* Left Column: Content */}
      <div className="col-span-1 px-4 py-10 max-md:order-2 md:pl-6">
        {detailsHref && detailsHref !== '#' ? (
          <Link href={detailsHref}>{titleNode}</Link>
        ) : id ? (
          <a href={`#${id}`}>{titleNode}</a>
        ) : (
          titleNode
        )}

        <p className="mt-2 line-clamp-3 !text-base !leading-6 !text-zinc-400 dark:!text-zinc-400">
          {description}
        </p>

        {techStack.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                title={tech.name}
                className="group relative flex size-8 aspect-square cursor-pointer items-center justify-center rounded-full bg-white dark:bg-zinc-600"
              >
                {tech.icon ? (
                  tech.icon
                ) : tech.iconSrc ? (
                  <img
                    src={tech.iconSrc}
                    alt={tech.alt ?? tech.name}
                    width={24}
                    height={24}
                    className="size-8 object-cover"
                  />
                ) : null}

                {tech.tooltip && (
                  <span className="pointer-events-none absolute -top-8 z-10 translate-y-1 scale-90 rounded bg-zinc-800 px-2 py-1 text-xs text-nowrap text-white opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
                    {tech.tooltip}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 grid gap-4 text-center text-sm md:flex">
          {onDetailsClick ? (
            <button
              type="button"
              onClick={onDetailsClick}
              className="cursor-pointer rounded-full border border-zinc-200 bg-white px-6 py-2.5 text-zinc-900 transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-50 active:scale-95 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700"
            >
              {detailsLabel}
            </button>
          ) : (
            <Link
              href={detailsHref}
              className="cursor-pointer rounded-full border border-zinc-200 bg-white px-6 py-2.5 text-zinc-900 transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-50 active:scale-95 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700"
            >
              {detailsLabel}
            </Link>
          )}

          {showLiveDemo &&
            (onLiveDemoClick ? (
              <button
                type="button"
                onClick={onLiveDemoClick}
                className="flex cursor-pointer items-center justify-center rounded-full bg-zinc-800 px-6 py-2.5 text-white transition duration-300 hover:-translate-y-0.5 hover:opacity-90 active:scale-95 dark:bg-zinc-200 dark:text-zinc-800"
              >
                {liveDemoLabel}
                <ArrowRight className="mt-0.5 ml-2 size-4.5" aria-hidden="true" />
              </button>
            ) : (
              <a
                href={liveDemoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer items-center justify-center rounded-full bg-zinc-800 px-6 py-2.5 text-white transition duration-300 hover:-translate-y-0.5 hover:opacity-90 active:scale-95 dark:bg-zinc-200 dark:text-zinc-800"
              >
                {liveDemoLabel}
                <ArrowRight className="mt-0.5 ml-2 size-4.5" aria-hidden="true" />
              </a>
            ))}
        </div>
      </div>

      {/* Right Column: Preview Image */}
      <div className="col-span-2 max-md:order-1">
        <img
          src={imageSrc}
          alt={imageAlt ?? title}
          width={2400}
          height={1400}
          decoding="async"
          className="h-auto w-full max-md:hidden"
        />
      </div>
    </div>
  );
}
