import type { ReactNode } from 'react';
import type { PortfolioProject } from '@/data/portfolio-data';
import type { TemplateTechItem } from './TemplateCard';

const NextJsIcon = () => (
  <svg viewBox="0 0 180 180" className="size-8 rounded-full" aria-hidden="true">
    <circle cx="90" cy="90" r="90" fill="#000000" />
    <path
      d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
      fill="white"
    />
    <rect x="115" y="54" width="12" height="72" fill="white" />
  </svg>
);

const ReactJsIcon = () => (
  <svg viewBox="-11.5 -10.232 23 20.463" className="size-5" aria-hidden="true">
    <circle r="2.05" fill="#00D8FF" />
    <g stroke="#00D8FF" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

const HtmlIcon = () => (
  <svg viewBox="0 0 32 32" className="size-5" aria-hidden="true">
    <path fill="#E44D26" d="M5.902 27.201L3.656 2h24.688l-2.249 25.197L15.985 30 5.902 27.201z" />
    <path fill="#F16529" d="M16 27.858l8.17-2.265 1.922-21.532H16v23.797z" />
    <path
      fill="#EBEBEB"
      d="M16 13.407h-4.09l-.282-3.165H16V7.151H8.25l.074.83.759 8.517H16v-3.091zm0 8.027l-.014.004-3.442-.929-.22-2.465H9.221l.433 4.852 6.332 1.758.014-.004v-3.216z"
    />
    <path
      fill="#FFFFFF"
      d="M15.989 13.407v3.091h3.806l-.358 4.009-3.448.93v3.216l6.337-1.757.046-.522.726-8.137.076-.83h-7.185zm0-6.256v3.091h7.466l.062-.694.141-1.567.074-.83h-7.743z"
    />
  </svg>
);

const TypeScriptIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5 rounded-[3px]" aria-hidden="true">
    <rect width="24" height="24" rx="3" fill="#3178C6" />
    <path
      fill="#FFFFFF"
      d="M13.7 12.6v7h-2.2v-7H8.9v-1.8h7.4v1.8h-2.6zm4.9 7.2c-1.3 0-2.3-.4-3-1.1l1.1-1.4c.5.5 1.2.8 1.9.8.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.4-1.1-1.4-.5-2.3-1.1-2.3-2.5 0-1.5 1.2-2.5 2.9-2.5 1.2 0 2.1.3 2.8.9l-1 1.4c-.5-.4-1.1-.6-1.8-.6-.6 0-1 .3-1 .7 0 .5.4.7 1.5 1.1 1.4.5 2.2 1.1 2.2 2.5 0 1.6-1.2 2.6-3 2.6z"
    />
  </svg>
);

const TailwindIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="#06B6D4" aria-hidden="true">
    <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z" />
  </svg>
);

const WordPressIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="#21759B" aria-hidden="true">
    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-8.5 10c0-1.224.262-2.387.73-3.439l4.022 11.019A8.506 8.506 0 013.5 12zm8.5 8.5c-.834 0-1.639-.123-2.401-.348l2.55-7.408 2.613 7.156c.017.042.038.081.061.117A8.46 8.46 0 0112 20.5zm1.17-12.482c.512-.027.973-.081.973-.081.458-.054.404-.727-.054-.701 0 0-1.378.108-2.267.108-.835 0-2.24-.108-2.24-.108-.458-.026-.512.674-.054.701 0 0 .434.054.892.081l1.324 3.63-1.86 5.578-3.096-9.208c.512-.027.973-.081.973-.081.458-.054.404-.727-.054-.701 0 0-1.378.108-2.267.108-.159 0-.347-.004-.546-.011A8.492 8.492 0 0112 3.5c2.214 0 4.229.847 5.741 2.235-.037-.002-.072-.007-.11-.007-.835 0-1.427.727-1.427 1.508 0 .701.404 1.293.835 1.994.323.566.701 1.293.701 2.344 0 .727-.28 1.571-.647 2.748l-.848 2.832-3.075-9.136zm4.66 11.339l2.596-7.508c.485-1.212.647-2.182.647-3.044 0-.313-.021-.603-.058-.875A8.468 8.468 0 0120.5 12a8.504 8.504 0 01-2.67 6.197z" />
  </svg>
);

const NodeMernIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="#339933" aria-hidden="true">
    <path d="M12 1.85c-.27 0-.55.07-.78.2l-7.44 4.3c-.48.28-.78.8-.78 1.36v8.58c0 .56.3 1.08.78 1.36l7.44 4.3c.46.27 1.1.27 1.56 0l7.44-4.3c.48-.28.78-.8.78-1.36V7.71c0-.56-.3-1.08-.78-1.36l-7.44-4.3c-.23-.13-.51-.2-.78-.2zm0 2.15l6.5 3.75v7.5L12 19l-6.5-3.75v-7.5L12 4z" />
  </svg>
);

const SupabaseIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
    <path
      fill="#3ECF8E"
      d="M13.7 21.8c-.5.6-1.5.3-1.5-.5V13h8.4c.8 0 1.2.9.7 1.5l-7.6 7.3zM10.3 2.2c.5-.6 1.5-.3 1.5.5V11H3.4c-.8 0-1.2-.9-.7-1.5l7.6-7.3z"
    />
  </svg>
);

const ShopifyIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5" fill="#95BF47" aria-hidden="true">
    <path d="M18.7 6.3c-.1-.2-.3-.3-.5-.3h-1.8C16.2 4.3 14.9 3 13.3 3c-.3 0-.6.1-.9.2-.3-.4-.8-.7-1.3-.7-1.5 0-2.7 1.5-3.1 3.7l-2.3.7c-.5.2-.6.3-.7.8L3.4 20l10.8 2 6.4-1.4-1.9-14.3zM13.2 4.3c.9 0 1.6.7 1.8 1.8l-3.6 1.1c.3-1.8 1-2.9 1.8-2.9zm-2.1-.6c.3 0 .5.1.7.3-.7.6-1.3 1.7-1.6 3.3l-1.9.6c.4-2.3 1.5-4.2 2.8-4.2z" />
  </svg>
);

const FlutterIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
    <path fill="#42A5F5" d="M14.3 2L4.3 12l3.1 3.1L20.5 2h-6.2z" />
    <path fill="#0D47A1" d="M14.3 11.2L8.9 16.6l5.4 5.4h6.2l-5.4-5.4 5.4-5.4h-6.2z" />
  </svg>
);

const FigmaIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
    <path fill="#F24E1E" d="M8.5 2h3.5v7H8.5a3.5 3.5 0 110-7z" />
    <path fill="#FF7262" d="M12 2h3.5a3.5 3.5 0 110 7H12V2z" />
    <path fill="#1ABCFE" d="M15.5 9a3.5 3.5 0 110 7 3.5 3.5 0 010-7z" />
    <path fill="#A259FF" d="M8.5 9H12v7H8.5a3.5 3.5 0 110-7z" />
    <path fill="#0ACF83" d="M8.5 16H12v3.5a3.5 3.5 0 11-3.5-3.5z" />
  </svg>
);

export interface TechStackOption {
  key: string;
  label: string;
  tooltip: string;
  icon: ReactNode;
}

export const TECH_STACK_OPTIONS: ReadonlyArray<TechStackOption> = [
  { key: 'nextjs', label: 'Next.js', tooltip: 'Available in Next.js', icon: <NextJsIcon /> },
  { key: 'reactjs', label: 'React.js', tooltip: 'Available in React.js', icon: <ReactJsIcon /> },
  { key: 'html', label: 'HTML5', tooltip: 'Available in HTML', icon: <HtmlIcon /> },
  { key: 'typescript', label: 'TypeScript', tooltip: 'Built with TypeScript', icon: <TypeScriptIcon /> },
  { key: 'tailwind', label: 'Tailwind CSS', tooltip: 'Styled with Tailwind CSS', icon: <TailwindIcon /> },
  { key: 'wordpress', label: 'WordPress', tooltip: 'Available in WordPress', icon: <WordPressIcon /> },
  { key: 'mern', label: 'MERN / Node.js', tooltip: 'Full-Stack MERN', icon: <NodeMernIcon /> },
  { key: 'supabase', label: 'Supabase', tooltip: 'Powered by Supabase', icon: <SupabaseIcon /> },
  { key: 'shopify', label: 'Shopify', tooltip: 'Available in Shopify', icon: <ShopifyIcon /> },
  { key: 'flutter', label: 'Flutter', tooltip: 'Built with Flutter', icon: <FlutterIcon /> },
  { key: 'figma', label: 'Figma', tooltip: 'Figma Design Included', icon: <FigmaIcon /> },
];

const TECH_CATALOG: Record<string, TemplateTechItem> = Object.fromEntries(
  TECH_STACK_OPTIONS.map((opt) => [
    opt.key,
    {
      name: opt.key,
      tooltip: opt.tooltip,
      icon: opt.icon,
    },
  ]),
);

export function normalizeTagToTechKey(tag: string): string | null {
  const lower = tag.trim().toLowerCase();
  if (lower === 'nextjs' || lower === 'next.js') {
    return 'nextjs';
  }
  if (lower === 'reactjs' || lower === 'react' || lower.startsWith('react ')) {
    return 'reactjs';
  }
  if (lower === 'html' || lower === 'html5') {
    return 'html';
  }
  if (lower === 'typescript' || lower === 'ts') {
    return 'typescript';
  }
  if (lower === 'tailwind' || lower === 'tailwind css' || lower === 'tailwindcss') {
    return 'tailwind';
  }
  if (lower === 'wordpress' || lower === 'woocommerce') {
    return 'wordpress';
  }
  if (lower === 'mern' || lower === 'mern stack' || lower === 'node.js' || lower === 'nodejs') {
    return 'mern';
  }
  if (lower === 'supabase') {
    return 'supabase';
  }
  if (lower === 'shopify') {
    return 'shopify';
  }
  if (lower === 'flutter') {
    return 'flutter';
  }
  if (lower === 'figma') {
    return 'figma';
  }
  return null;
}

/**
 * Extracts canonical tech keys (e.g. `['nextjs', 'reactjs', 'html']`) from a database `tags` array.
 */
export function extractTechKeysFromTags(tags: readonly string[] = []): string[] {
  const seen = new Set<string>();
  const keys: string[] = [];

  for (const tag of tags) {
    const key = normalizeTagToTechKey(tag);
    if (key && !seen.has(key) && TECH_CATALOG[key]) {
      seen.add(key);
      keys.push(key);
    }
  }

  return keys;
}

/**
 * Returns non-tech, non-Premium custom tags so the Admin form can edit extra tags cleanly.
 */
export function extractCustomNonTechTags(tags: readonly string[] = []): string[] {
  return tags.filter((tag) => {
    const trimmed = tag.trim();
    if (!trimmed) {
      return false;
    }
    if (trimmed.toLowerCase() === 'premium') {
      return false;
    }
    return normalizeTagToTechKey(trimmed) === null;
  });
}

/**
 * Resolves a PortfolioProject's database `tags` / `webStack` into PrebuiltUI tech stack badges.
 */
export function resolveProjectTechStack(project: Pick<PortfolioProject, 'tags' | 'webStack'>): TemplateTechItem[] {
  const keys = extractTechKeysFromTags(project.tags ?? []);
  const items = keys.map((k) => TECH_CATALOG[k]);

  if (items.length === 0 && project.webStack && TECH_CATALOG[project.webStack]) {
    items.push(TECH_CATALOG[project.webStack]);
  }

  return items;
}

/**
 * Checks whether a database project should display the Premium ribbon.
 */
export function isProjectPremium(project: { highlight?: string | null; tags?: readonly string[] | null }): boolean {
  if (project.highlight?.trim().toLowerCase() === 'premium') {
    return true;
  }
  return (project.tags ?? []).some((tag) => tag.trim().toLowerCase() === 'premium');
}
