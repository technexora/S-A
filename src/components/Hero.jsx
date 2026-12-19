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
    image: MEDIA.prodTransformer,
    imageFit: 'cover',
    label: 'S&A Synergy · Fibre Glass & Insulation',
    title: 'Electrical Insulation',
    accent: 'Components',
    end: '',
    description:
      'Explore fibre glass, epoxy insulation, and transformer components from the S&A Synergy product range.',
    primaryRoute: '/products/sanergy/fiber-glass-sheet',
    secondaryRoute: '/products/sanergy',
    secondaryLabel: 'Browse Synergy Catalog',
    theme: 'dark',
  },
  {
    image: MEDIA.heroMarketingElectrical,
    label: 'S&A Marketing · Industrial Supplies',
    title: 'Hardware &',
    accent: 'Electrical Supplies',
    end: '',
    description:
      'Browse industrial hardware, safety material, protective covers, and electrical products for business enquiries.',
    primaryRoute: '/products/marketing/nut-bolt-and-stud-all-categories',
    secondaryRoute: '/products/marketing',
    secondaryLabel: 'Browse Marketing Catalog',
    theme: 'dark',
  },
  {
    image: MEDIA.homeTextilesHero,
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

  return (
    <section
      className="relative isolate min-h-[620px] overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white xl:min-h-[540px]"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-royal-500/20 blur-3xl" />

      <div className="corporate-container relative z-10 py-12 sm:py-16 xl:min-h-[540px] xl:py-0">
        <div className="grid items-center xl:min-h-[540px] xl:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-7 xl:col-span-6"
          >
            <div className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] backdrop-blur-md ${
              slide.theme === 'light'
                ? 'border border-royal-600/20 bg-white/85 text-royal-700'
                : 'border border-cyan-400/35 bg-navy-950/55 text-cyan-300'
            }`}>
              <ShieldCheck className={`h-4 w-4 ${slide.theme === 'light' ? 'text-royal-600' : 'text-cyan-400'}`} />
              {slide.label}
            </div>

            <h1 key={activeSlide} className={`max-w-[520px] animate-[fadeIn_0.5s_ease-out] font-display text-[2.4rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem] ${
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

            <p className={`max-w-[500px] border-l-2 pl-5 text-base leading-relaxed sm:text-lg ${
              slide.theme === 'light'
                ? 'border-royal-600/70 text-silver-500'
                : 'border-cyan-400/70 text-silver-100'
            }`}>
              {slide.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to={slide.primaryRoute}
                className={`btn-primary px-6 py-4 ${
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
                className={`px-6 py-4 ${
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
      </div>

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
        className="hero-background-swiper relative mx-auto aspect-video w-[calc(100%-2rem)] overflow-hidden rounded-2xl bg-[#e2e5e4] shadow-glass-lg xl:absolute xl:inset-y-0 xl:right-0 xl:mx-0 xl:aspect-auto xl:h-full xl:w-[53%] xl:rounded-none xl:shadow-none"
      >
        {HERO_SLIDES.map((item) => (
          <SwiperSlide key={item.image} className="bg-[#e2e5e4]">
            <img
              src={item.image}
              alt={item.label}
              className={`h-full w-full ${
                item.imageFit === 'cover' ? 'object-cover' : 'object-contain'
              }`}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
