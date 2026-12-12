'use client';

import type { ComponentProps } from 'react';
import RawMarquee from 'react-fast-marquee';

type MarqueeComponent = typeof RawMarquee;

const ResolvedMarquee: MarqueeComponent =
  RawMarquee &&
  typeof RawMarquee === 'object' &&
  'default' in RawMarquee &&
  !('$$typeof' in RawMarquee)
    ? (RawMarquee as unknown as { default: MarqueeComponent }).default
    : RawMarquee;

export default function Marquee(props: ComponentProps<MarqueeComponent>) {
  return <ResolvedMarquee {...props} />;
}
