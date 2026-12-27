import {
  Activity,
  BarChart3,
  Calendar,
  HeartHandshake,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Globe,
  Layers,
  Megaphone,
  Palette,
  Rocket,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export const LUCIDE_ICON_MAP: Record<string, LucideIcon> = {
  'search-check': SearchCheck,
  compass: Compass,
  rocket: Rocket,
  'trending-up': TrendingUp,
  'bar-chart-3': BarChart3,
  megaphone: Megaphone,
  code: Code2,
  smartphone: Smartphone,
  globe: Globe,
  shield: ShieldCheck,
  layers: Layers,
  zap: Zap,
  target: Target,
  users: Users,
  palette: Palette,
  cpu: Cpu,
  activity: Activity,
  calendar: Calendar,
  'heart-handshake': HeartHandshake,
  briefcase: Briefcase,
  sparkles: Sparkles,
  'check-circle': CheckCircle2,
};

export const LUCIDE_ICON_OPTIONS = Object.keys(LUCIDE_ICON_MAP).map((key) => ({
  value: key,
  label: key
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' '),
}));

export const NS_SHAPE_OPTIONS = [
  'ns-shape-7',
  'ns-shape-9',
  'ns-shape-15',
  'ns-shape-17',
  'ns-shape-19',
  'ns-shape-24',
  'ns-shape-25',
  'ns-shape-34',
  'ns-shape-36',
  'ns-shape-1',
  'ns-shape-2',
  'ns-shape-3',
  'ns-shape-4',
  'ns-shape-5',
  'ns-shape-6',
  'ns-shape-8',
  'ns-shape-10',
  'ns-shape-11',
  'ns-shape-12',
  'ns-shape-13',
  'ns-shape-14',
  'ns-shape-16',
  'ns-shape-18',
  'ns-shape-20',
  'ns-shape-21',
  'ns-shape-22',
  'ns-shape-23',
  'ns-shape-26',
  'ns-shape-27',
  'ns-shape-28',
  'ns-shape-29',
] as const;

export const CUSTOM_SVG_OPTIONS = [
  { value: 'local-seo', label: 'SEO Isometric Cubes (SVG)' },
  { value: 'analytics', label: 'Analytics Isometric Cubes (SVG)' },
] as const;

export function getLucideIcon(name: string, fallback: LucideIcon = Sparkles): LucideIcon {
  return LUCIDE_ICON_MAP[name] ?? fallback;
}

export function renderServiceIcon(
  iconType: 'shape' | 'svg' | 'lucide',
  icon: string,
  size = 52,
  className?: string,
) {
  if (iconType === 'svg' && icon === 'local-seo') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 52 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M47.6693 13.4643L26.0026 0.953125L4.33594 13.4643M47.6693 13.4643L26.0026 25.6406M47.6693 13.4643V18.1908L43.1449 20.8227M26.0026 50.998L47.6693 38.1518V33.1116M26.0026 50.998L4.33594 38.1518V33.1116M26.0026 50.998V46.0505M4.33594 13.4643L26.0026 25.6406M4.33594 13.4643V18.1908L8.86032 20.8227M26.0026 25.6406V30.7947M26.0026 30.7947L8.86032 20.8227M26.0026 30.7947L43.1449 20.8227M26.0026 35.8919L47.6693 23.0099M26.0026 35.8919L4.33594 23.0099M26.0026 35.8919V40.9533M47.6693 23.0099V27.9218L43.1449 30.573M47.6693 23.0099L43.1449 20.8227M4.33594 23.0099V27.9218L8.86032 30.573M4.33594 23.0099L8.86032 20.8227M26.0026 40.9533L8.86032 30.573M26.0026 40.9533L43.1449 30.573M26.0026 46.0505L47.6693 33.1116M26.0026 46.0505L4.33594 33.1116M47.6693 33.1116L43.1449 30.573M4.33594 33.1116L8.86032 30.573"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (iconType === 'svg' && icon === 'analytics') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 52 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M47.6693 13.4781L26.0026 0.953125L17.317 5.97407M47.6693 13.4781V38.528L26.0026 51.0529M47.6693 13.4781L38.9367 18.5261M26.0026 51.0529V26.003M26.0026 51.0529L17.317 46.032V40.6548M4.33594 13.4781V38.528L12.7853 43.4123M4.33594 13.4781L26.0026 26.003M4.33594 13.4781L12.7853 8.59371L17.317 11.2247M26.0026 26.003L34.4051 21.1458M12.7853 43.4123V29.1393L17.317 32.0697V40.6548M12.7853 43.4123L17.317 40.6548M38.9367 33.6746V18.5261M38.9367 33.6746L34.4051 36.4632V31.0714M38.9367 33.6746L34.4051 31.0714M38.9367 18.5261L17.317 5.97407M34.4051 21.1458V31.0714M34.4051 21.1458L17.317 11.2247M17.317 5.97407V11.2247"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (iconType === 'lucide') {
    const LucideIcon = getLucideIcon(icon);
    return <LucideIcon size={Math.round(size * 0.85)} strokeWidth={1.6} className={className} aria-hidden="true" />;
  }

  return (
    <span
      className={`${icon} ${className ?? ''}`}
      style={{ fontSize: `${size}px`, lineHeight: 1 }}
      aria-hidden="true"
    />
  );
}
