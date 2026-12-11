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
    image: MEDIA.prodHardwareElectrical,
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
      className="relative min-h-[620px] overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white transition-colors duration-700"
    >
      <div className="absolute inset-0 z-0">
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
          className="h-full w-full hero-background-swiper xl:ml-auto xl:mr-0 xl:w-[54%]"
        >
          {HERO_SLIDES.map((item) => (
            <SwiperSlide key={item.image} className="bg-navy-950">
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden h-full w-full scale-110 object-cover opacity-80 blur-3xl xl:block"
              />
              <img
                src={item.image}
                alt={item.label}
                className="relative z-10 h-full w-full object-contain object-center opacity-100 md:object-right 2xl:object-cover 2xl:object-[center_45%]"
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-full bg-gradient-to-r from-navy-950/80 via-navy-950/35 to-transparent xl:w-[46%]" />
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-full bg-gradient-to-t from-navy-950/20 via-transparent to-transparent xl:w-[46%]" />
      </div>

      <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-royal-500/20 blur-3xl" />

      <div className="corporate-container relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 xl:grid-cols-12">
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

    </section>
  );
}
