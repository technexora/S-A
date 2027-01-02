import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import { MEDIA } from '../assets/media';

const HERO_SLIDES = [
  {
    image: MEDIA.heroSanergyElectrical,
    imageAspect: 'aspect-video',
    label: 'S&A Synergy · Fibre Glass & Insulation',
    title: 'Electrical Insulation &',
    accent: 'Transformer Components',
    end: '',
    description:
      'Browse fibre glass sheets, epoxy insulators, bushings, and transformer components from the S&A Synergy range.',
    primaryRoute: '/products/sanergy?search=Fiber%20Glass%20Sheet',
    secondaryRoute: '/products/sanergy',
    secondaryLabel: 'Browse Synergy Catalog',
    theme: 'dark',
  },
  {
    image: MEDIA.heroSynergyProducts,
    imageAspect: 'aspect-[8/5]',
    contain: true,
    label: 'Fibre Glass & Transformer Products',
    title: 'S&A',
    accent: 'Synergy',
    description:
      'Explore fibre glass sheets, epoxy insulators, bushings, and other transformer components.',
    primaryRoute: '/products/sanergy',
    secondaryRoute: '/companies/sanergy',
    secondaryLabel: 'About S&A Synergy',
    theme: 'dark',
  },
  {
    image: MEDIA.heroMarketingProducts,
    imageAspect: 'aspect-[8/5]',
    contain: true,
    label: 'Industrial & Power Project Material',
    title: 'S&A',
    accent: 'Marketing',
    description:
      'Find fasteners, electrical supplies, safety equipment, and storage bins for industrial and power projects.',
    primaryRoute: '/products/marketing',
    secondaryRoute: '/companies/marketing',
    secondaryLabel: 'About S&A Marketing',
    theme: 'dark',
  },
  {
    image: MEDIA.homeTextiles,
    imageAspect: 'aspect-[8/5]',
    label: 'Advay Bharat Enterprises · COZIANA COMFORT',
    title: 'Comfort for',
    accent: 'Everyday Living',
    end: '',
    description:
      'Discover bed sheets, pillows, comforters, quilts, blankets, and cushions in the COZIANA COMFORT range.',
    primaryRoute: '/products/third-company/bed-sheet',
    secondaryRoute: '/products/third-company',
    secondaryLabel: 'Browse COZIANA COMFORT',
    theme: 'dark',
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = HERO_SLIDES[activeSlide];
  const isFullBleedSlide = activeSlide === 0;

  return (
    <section
      className={`relative isolate overflow-hidden text-white ${
        isFullBleedSlide
          ? slide.imageAspect
          : 'bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 xl:grid xl:grid-cols-2'
      }`}
    >
      {!isFullBleedSlide && (
        <div className="relative flex items-center px-4 py-12 sm:px-6 sm:py-16 lg:px-12 xl:px-12 xl:py-8">
          <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-royal-500/20 blur-3xl" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative z-10 space-y-7 xl:space-y-3"
          >
          <div className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] backdrop-blur-md ${
            slide.theme === 'light'
              ? 'border border-royal-600/20 bg-white/85 text-royal-700'
              : 'border border-cyan-400/35 bg-navy-950/55 text-cyan-300'
          }`}>
            <ShieldCheck className={`h-4 w-4 ${slide.theme === 'light' ? 'text-royal-600' : 'text-cyan-400'}`} />
            {slide.label}
          </div>

          <h1 key={activeSlide} className={`max-w-[640px] animate-[fadeIn_0.5s_ease-out] font-display text-[2.4rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.25rem] xl:text-[2.5rem] ${
            slide.theme === 'light' ? 'text-navy-900' : 'text-white'
          }`}>
            {slide.title}{' '}
            <span className={`bg-gradient-to-r bg-clip-text text-transparent ${
              slide.theme === 'light'
                ? 'from-royal-700 to-cyan-600'
                : 'from-cyan-200 to-cyan-400'
            } block`}>
              {slide.accent}{slide.end ? ` ${slide.end}` : ''}
            </span>
          </h1>

          <p className={`max-w-[500px] border-l-2 pl-5 text-base leading-relaxed sm:text-lg xl:text-base ${
            slide.theme === 'light'
              ? 'border-royal-600/70 text-silver-500'
              : 'border-cyan-400/70 text-silver-100'
          }`}>
            {slide.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to={slide.primaryRoute}
              className={`btn-primary px-6 py-4 xl:py-3 ${
                slide.theme === 'light'
                  ? 'border border-royal-700 bg-royal-700 shadow-lg shadow-royal-700/20 hover:bg-royal-600'
                  : 'bg-royal-500 shadow-lg shadow-royal-600/30 hover:bg-royal-600'
              }`}
            >
              Explore Our Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={slide.secondaryRoute}
              className={`px-6 py-4 xl:py-3 ${
                slide.theme === 'light'
                  ? 'inline-flex items-center justify-center gap-2 rounded-xl border border-silver-300 bg-white text-sm font-semibold text-navy-900 shadow-sm transition hover:border-royal-600/40 hover:text-royal-700'
                  : 'btn-glass-light'
              }`}
            >
              <ArrowRight className={`h-4 w-4 ${slide.theme === 'light' ? 'text-royal-600' : 'text-cyan-400'}`} />
              {slide.secondaryLabel}
            </Link>
          </div>
          </motion.div>
        </div>
      )}

      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        autoplay={{ delay: 5200, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        onSlideChange={(instance) => {
          setActiveSlide(instance.realIndex);
        }}
        className={`hero-background-swiper overflow-hidden bg-[#dcdcdc] ${
          isFullBleedSlide
            ? 'absolute inset-0 h-full w-full'
            : `relative w-full ${slide.imageAspect}`
        }`}
      >
        {HERO_SLIDES.map((item) => (
          <SwiperSlide key={item.image} className="bg-[#dcdcdc]">
            <img
              src={item.image}
              alt={item.label}
              className={`h-full w-full object-center ${item.contain || item.image === MEDIA.heroSanergyElectrical ? 'object-contain' : 'object-cover'}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
