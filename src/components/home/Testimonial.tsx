'use client';

import { PartnerVideoTestimonial, partnerVideoTestimonials } from '@/data/partner-videos';
import { cn } from '@/utils/cn';
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

interface TestimonialProps {
  className?: string;
  bgClassName?: string;
  gradientClassName?: string;
  cardClassName?: string;
  showBadge?: boolean;
  badgeText?: string;
  heading?: string;
  description?: string;
  stories?: PartnerVideoTestimonial[];
}

const TopographicBackdrop = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 360 540"
    fill="none"
    className="pointer-events-none absolute inset-0 size-full object-cover opacity-80">
    <path
      d="M-35 90C25 55 85 110 135 70C185 30 230 -15 310 20"
      stroke="white"
      strokeOpacity="0.08"
      strokeWidth="1.25"
    />
    <path
      d="M-45 145C20 105 90 155 155 105C220 55 275 15 385 55"
      stroke="white"
      strokeOpacity="0.07"
      strokeWidth="1.25"
    />
    <path
      d="M-30 215C45 180 95 235 170 185C245 135 305 110 390 140"
      stroke="white"
      strokeOpacity="0.06"
      strokeWidth="1.25"
    />
    <path
      d="M-40 315C35 280 115 340 195 290C275 240 315 220 395 255"
      stroke="white"
      strokeOpacity="0.06"
      strokeWidth="1.25"
    />
    <path
      d="M235 -20C215 45 255 95 315 105C360 112 385 80 395 45"
      stroke="white"
      strokeOpacity="0.08"
      strokeWidth="1.25"
    />
    <circle cx="52" cy="142" r="78" stroke="white" strokeOpacity="0.05" strokeWidth="1.25" />
    <circle cx="52" cy="142" r="46" stroke="white" strokeOpacity="0.06" strokeWidth="1.25" />
  </svg>
);

const QuoteMarkIcon = () => (
  <svg aria-hidden="true" width="22" height="16" viewBox="0 0 22 16" fill="none" className="text-secondary/30">
    <path
      d="M9.1 0.8L6.2 8.2H9.6V15.4H1.4V8.9L4.8 0.8H9.1ZM20.6 0.8L17.7 8.2H21.1V15.4H12.9V8.9L16.3 0.8H20.6Z"
      fill="currentColor"
    />
  </svg>
);

interface PartnerVideoCardProps {
  item: PartnerVideoTestimonial;
  isPlaying: boolean;
  isMuted: boolean;
  onPlay: (id: number) => void;
  onPause: () => void;
  onToggleMute: () => void;
  cardClassName?: string;
}

const PartnerVideoCard = ({
  item,
  isPlaying,
  isMuted,
  onPlay,
  onPause,
  onToggleMute,
  cardClassName,
}: PartnerVideoCardProps) => {
  return (
    <article
      className={cn(
        'relative aspect-[9/14] min-h-[440px] sm:min-h-[470px] lg:min-h-[500px] w-[84%] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-48px)/3)] shrink-0 snap-start overflow-hidden rounded-[20px] select-none shadow-[0_12px_28px_-8px_rgba(16,24,40,0.16)] dark:shadow-[0_14px_32px_-8px_rgba(0,0,0,0.5)] transition-shadow duration-300',
        isPlaying ? 'bg-[#0A0A0C]' : 'bg-[#111114] dark:bg-[#0A0A0C]',
        cardClassName,
      )}>
      {isPlaying ? (
        <div className="relative size-full overflow-hidden">
          {item.videoUrl ? (
            <video
              src={item.videoUrl}
              poster={item.posterImage}
              autoPlay
              playsInline
              loop
              muted={isMuted}
              className="absolute inset-0 size-full object-cover object-top"
            />
          ) : (
            <Image
              src={item.posterImage}
              alt={`${item.name}, ${item.company}`}
              fill
              sizes="(max-width: 640px) 84vw, (max-width: 1024px) 48vw, 32vw"
              className="object-cover object-top transition-transform duration-700"
              priority={item.id === 1}
            />
          )}

          {/* Top & bottom contrast scrims */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-black/65 via-black/25 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />

          {/* Clickable backdrop to pause */}
          <button
            type="button"
            onClick={onPause}
            aria-label={`Pause video testimonial from ${item.name}`}
            className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-500"
          />

          {/* Top controls bar */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-2 p-4">
            <span className="inline-flex max-w-[calc(100%-92px)] items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-md">
              <span className="size-1.5 shrink-0 rounded-full bg-primary-400" />
              <span className="truncate">
                {item.name} &middot; {item.company}
              </span>
            </span>

            <div className="pointer-events-auto flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? `Unmute ${item.name} testimonial` : `Mute ${item.name} testimonial`}
                className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/75 active:scale-95 focus-visible:outline-2 focus-visible:outline-primary-500">
                {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
              <button
                type="button"
                onClick={onPause}
                aria-label={`Pause ${item.name} testimonial`}
                className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/75 active:scale-95 focus-visible:outline-2 focus-visible:outline-primary-500">
                <Pause className="size-4 fill-white" />
              </button>
            </div>
          </div>

          {/* Live-style talking-head captions */}
          <div className="pointer-events-none absolute inset-x-5 bottom-7 z-30 flex flex-col items-center gap-1.5 text-center">
            <p className="text-base font-medium leading-snug text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
              {item.captionLead}
            </p>
            <span className="inline-block rounded-md bg-primary-600 px-2.5 py-0.5 text-base font-semibold leading-snug text-white shadow-md">
              {item.captionHighlight}
            </span>
          </div>

          {/* Bottom playback hairline progress indicator */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-1 bg-white/20">
            <div className="h-full w-2/5 bg-primary-500 motion-reduce:transition-none" />
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onPlay(item.id)}
          aria-label={`Play video testimonial from ${item.name}, ${item.company}`}
          className="group relative flex size-full cursor-pointer flex-col justify-between overflow-hidden text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-500">
          {/* Ambient radial accent & contour backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(225,29,72,0.22),transparent_58%)]"
          />
          <TopographicBackdrop />

          {/* Clean top bar above quote sheet */}
          <div className="relative z-30 flex items-center justify-between px-4 pt-3.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-white/70">
              <span className="size-1.5 rounded-full bg-primary-400" />
              Partner Story
            </span>
            <span className="rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 text-xs font-medium tabular-nums text-white/90 backdrop-blur-md">
              {item.duration}
            </span>
          </div>

          {/* Upper editorial quote sheet */}
          <div className="relative z-10 mt-3 ml-8 mr-4 rounded-2xl bg-white p-5 pb-12 shadow-xl">
            <QuoteMarkIcon />
            <p className="mt-2.5 text-base font-medium leading-snug tracking-tight text-secondary">
              {item.headlineQuote}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-secondary/70 line-clamp-3">
              {item.fullQuote}
            </p>
          </div>

          {/* Grounded foreground portrait framing face cleanly above bottom metadata */}
          <div className="pointer-events-none absolute bottom-[106px] left-4 z-20 h-[270px] w-[196px] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/15">
            <Image
              src={item.posterImage}
              alt={item.name}
              fill
              sizes="200px"
              className="object-cover object-[50%_38%] transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#09090B] via-[#09090B]/50 to-transparent"
            />
          </div>

          {/* Centered circular Play button */}
          <span
            aria-hidden="true"
            className="absolute top-[54%] left-1/2 z-40 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-primary-400/60 group-hover:bg-primary-600/90">
            <Play className="ml-0.5 size-6 fill-white text-white" />
          </span>

          {/* Bottom dark scrim & speaker metadata */}
          <div className="relative z-30 mt-auto bg-gradient-to-t from-[#09090B] via-[#09090B]/94 via-68% to-transparent px-5 pt-14 pb-5">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-primary-400">{item.company}</p>
            <p className="mt-1.5 text-sm leading-snug text-white/95 line-clamp-2">{item.headlineQuote}</p>
            <div className="mt-3">
              <h3 className="text-sm font-medium leading-tight text-white">{item.name}</h3>
              <p className="mt-0.5 text-xs text-white/75">{item.role}</p>
            </div>
          </div>
        </button>
      )}
    </article>
  );
};

const Testimonial = ({
  className,
  bgClassName = 'bg-white dark:bg-black',
  cardClassName,
  showBadge = false,
  badgeText = 'Partner Stories',
  heading = 'What Our Partners Say',
  description = 'Hear directly from founders and teams scaling their digital products and campaigns with Source 365.',
  stories,
}: TestimonialProps = {}) => {
  const storyItems = stories && stories.length > 0 ? stories : partnerVideoTestimonials;
  const [activeVideoId, setActiveVideoId] = useState<number | null>(storyItems[0]?.id ?? null);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [stopCount, setStopCount] = useState<number>(2);
  const [canScrollPrev, setCanScrollPrev] = useState<boolean>(false);
  const [canScrollNext, setCanScrollNext] = useState<boolean>(true);

  const trackRef = useRef<HTMLDivElement>(null);

  const updateScrollBounds = useCallback(() => {
    const el = trackRef.current;
    if (!el) {
      return;
    }
    const cards = Array.from(el.querySelectorAll<HTMLElement>('article'));
    if (cards.length > 0) {
      const cardStep = cards.length > 1 ? Math.max(1, cards[1].offsetLeft - cards[0].offsetLeft) : cards[0].offsetWidth;
      const visibleCount = Math.max(1, Math.min(cards.length, Math.round((el.clientWidth + 24) / cardStep)));
      const nextStops = Math.max(1, cards.length - visibleCount + 1);
      setStopCount(nextStops);
      setActiveSlide((prev) => Math.min(prev, nextStops - 1));
    }

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    updateScrollBounds();
    window.addEventListener('resize', updateScrollBounds);
    return () => window.removeEventListener('resize', updateScrollBounds);
  }, [updateScrollBounds]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el) {
        return;
      }
      const cards = el.querySelectorAll<HTMLElement>('article');
      const clampedIndex = Math.max(0, Math.min(index, stopCount - 1));
      const targetCard = cards[clampedIndex];
      if (!targetCard) {
        return;
      }

      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const baseOffset = cards[0]?.offsetLeft ?? 0;
      const targetLeft = Math.min(Math.max(0, targetCard.offsetLeft - baseOffset), maxScroll);
      el.scrollTo({ left: targetLeft, behavior: 'smooth' });
      setActiveSlide(clampedIndex);
    },
    [stopCount],
  );

  const handleTrackScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) {
      return;
    }
    updateScrollBounds();

    const cards = Array.from(el.querySelectorAll<HTMLElement>('article'));
    if (cards.length === 0) {
      return;
    }

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll <= 0) {
      setActiveSlide(0);
      return;
    }

    if (el.scrollLeft >= maxScroll - 4) {
      setActiveSlide(stopCount - 1);
      return;
    }

    const baseOffset = cards[0].offsetLeft;
    let nearestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    cards.slice(0, stopCount).forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - baseOffset - el.scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        nearestIndex = index;
      }
    });
    setActiveSlide(nearestIndex);
  }, [stopCount, updateScrollBounds]);

  const handleStep = useCallback(
    (direction: -1 | 1) => {
      const nextIndex = Math.max(0, Math.min(activeSlide + direction, stopCount - 1));
      scrollToSlide(nextIndex);
    },
    [activeSlide, scrollToSlide, stopCount],
  );

  return (
    <RevealAnimation delay={0.1}>
      <section
        aria-label="What Our Partners Say"
        className={cn(
          bgClassName,
          'pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]',
          className,
        )}>
        <div className="main-container">
          {/* Header */}
          <div className="mb-10 md:mb-12 text-center space-y-3">
            {showBadge && (
              <div className="inline-flex items-center justify-center rounded-full border border-stroke-2 dark:border-stroke-6 bg-background-2 dark:bg-background-8 px-4.5 py-1.5 text-xs md:text-sm font-normal text-secondary/80 dark:text-accent/80 shadow-2xs">
                <span>{badgeText}</span>
              </div>
            )}
            <h2 className="font-medium text-secondary dark:text-accent">{heading}</h2>
            <p className="mx-auto max-w-[600px] leading-relaxed text-secondary/70 dark:text-accent/70 text-balance">
              {description}
            </p>
          </div>

          {/* 3-Up Portrait Video Carousel */}
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="scroll-bar relative -mx-2 -mt-2 -mb-6 flex gap-5 lg:gap-6 overflow-x-auto snap-x snap-proximity lg:snap-none px-2 pt-2 pb-10">
            {storyItems.map((item) => (
              <PartnerVideoCard
                key={item.id}
                item={item}
                isPlaying={activeVideoId === item.id}
                isMuted={isMuted}
                onPlay={(id) => setActiveVideoId(id)}
                onPause={() => setActiveVideoId(null)}
                onToggleMute={() => setIsMuted((prev) => !prev)}
                cardClassName={cardClassName}
              />
            ))}
          </div>

          {/* Bottom Carousel Controls Row */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Partner video slides">
              {Array.from({ length: stopCount }).map((_, index) => {
                const isActive = activeSlide === index;
                return (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View partner videos page ${index + 1} of ${stopCount}`}
                    onClick={() => scrollToSlide(index)}
                    className="group flex min-h-8 cursor-pointer items-center py-2 rounded-full focus-visible:outline-2 focus-visible:outline-primary-500">
                    <span
                      className={cn(
                        'block h-1.5 rounded-full transition-all duration-300',
                        isActive
                          ? 'w-9 bg-primary-500'
                          : 'w-4 bg-secondary/20 dark:bg-accent/20 group-hover:bg-secondary/45 dark:group-hover:bg-accent/45',
                      )}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                disabled={!canScrollPrev}
                aria-label="Previous partner videos"
                className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-stroke-1 dark:border-stroke-7 bg-background-2 dark:bg-background-8 text-secondary dark:text-accent transition-all hover:border-secondary hover:bg-secondary hover:text-white active:scale-95 dark:hover:border-accent dark:hover:bg-accent dark:hover:text-secondary disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-primary-500">
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                disabled={!canScrollNext}
                aria-label="Next partner videos"
                className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-stroke-1 dark:border-stroke-7 bg-background-2 dark:bg-background-8 text-secondary dark:text-accent transition-all hover:border-secondary hover:bg-secondary hover:text-white active:scale-95 dark:hover:border-accent dark:hover:bg-accent dark:hover:text-secondary disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-primary-500">
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </RevealAnimation>
  );
};

export default Testimonial;
