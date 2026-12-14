'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/LinkButton';
import fallbackReviews from '@/data/json/testimonials/testimonials.json';
import type { ClientReviewRow } from '@/lib/data/types';
import gradient9 from '@public/images/ns-img-501.png';
import Image from 'next/image';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const GRADIENTS = [
  'bg-linear-[156deg,_#FFF_32.92%,_#FFB9A2_91%]',
  'bg-linear-[156deg,_#FFF_32.92%,_#83E7EE_91%]',
  'bg-linear-[156deg,_#FFF_32.92%,_#C6F56F_91%]',
  'bg-linear-[156deg,_#FFF_32.92%,_#FFD6A5_91%]',
];
const pickGradient = (i: number) => GRADIENTS[i % GRADIENTS.length];

type Review = {
  id?: string | number;
  name: string;
  title?: string;
  quote: string;
  avatar?: string;
  position?: string;
};

const Reviews = ({ reviews: propReviews }: { reviews?: ClientReviewRow[] }) => {
  const displayReviews: Review[] =
    propReviews && propReviews.length > 0
      ? propReviews.map((r) => ({
          id: r.id,
          name: r.name,
          quote: r.quote,
          avatar: r.avatar_url,
          position: r.company ? `${r.position}, ${r.company}` : r.position,
        }))
      : (fallbackReviews as Review[]);

  return (
    <section className="pt-14 pb-14 md:pt-16 md:pb-16 lg:pt-[88px] lg:pb-[88px] xl:pt-[100px] xl:pb-[100px]">
      <div className="main-container">
        <div className="space-y-10 md:space-y-14">
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.2}>
              <span className="badge badge-cyan mb-5">Customer Success</span>
            </RevealAnimation>
            <RevealAnimation delay={0.1}>
              <h2>Real people. Real results.</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <p className="mx-auto max-w-[472px] md:w-full">
                Verified feedback from founders and operators scaling their products and campaigns with Source 365.
              </p>
            </RevealAnimation>
          </div>

          <RevealAnimation delay={0.4}>
            <div className="relative overflow-hidden">
              <Swiper
                spaceBetween={20}
                slidesPerView={1}
                centeredSlides={false}
                breakpoints={{
                  640: {
                    slidesPerView: 1.4,
                    spaceBetween: 24,
                    centeredSlides: true,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 24,
                    centeredSlides: false,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                    centeredSlides: true,
                  },
                }}
                loop={true}
                speed={1500}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                navigation={false}
                pagination={false}
                scrollbar={false}
                className="swiper reviews-swiper">
                {displayReviews.map((review: Review, i: number) => {
                    const figureBg = pickGradient(i);

                    return (
                      <SwiperSlide className="swiper-slide !h-auto" key={review.id ?? `${review.name}-${i}`}>
                        <div className="dark:bg-background-6 relative z-0 flex h-full min-h-[250px] flex-col justify-between gap-y-6 overflow-hidden rounded-[20px] bg-white p-6 sm:p-8">
                          {/* Gradient overlay for active slide - merged from GradientOverlay */}
                          <div className="gradient-overlay pointer-events-none absolute -top-[180px] -left-[180px] -z-10 h-full w-full opacity-0 transition-opacity duration-300 select-none max-md:h-[300px] max-md:w-[350px] md:-top-[190px] md:-left-[190px] lg:-top-[150px] lg:-left-[150px] xl:-top-[220px] xl:-left-[220px]">
                            <Image
                              src={gradient9}
                              alt="Decorative gradient background overlay"
                              className="-rotate-[90deg]"
                            />
                          </div>

                          <figure className={`inline-block size-14 shrink-0 rounded-full ${figureBg} relative overflow-hidden`}>
                            <Image
                              src={review.avatar ?? '/images/ns-avatar-1.png'}
                              alt={review.name ?? 'avatar'}
                              className="size-full object-cover"
                              width={56}
                              height={56}
                            />
                          </figure>

                          <p className="text-secondary/75 dark:text-accent/75 review-text leading-relaxed">
                            {`"${review.quote}"`}
                          </p>

                          <div>
                            <p className="text-secondary dark:text-accent review-name text-lg leading-[1.5] font-medium">
                              {review.name}
                            </p>
                            {review.position && (
                              <p className="text-secondary/60 dark:text-accent/60 text-tagline-2 review-title">
                                {review.position}
                              </p>
                            )}
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
              </Swiper>
            </div>
          </RevealAnimation>
        </div>
        <RevealAnimation delay={0.5}>
          <div className="mt-10 text-center lg:mt-14">
            <LinkButton
              href="/testimonial"
              className="btn btn-md btn-secondary hover:btn-primary dark:btn-accent inline-flex min-h-[44px] w-full items-center justify-center sm:w-auto">
              View all reviews
            </LinkButton>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default Reviews;
