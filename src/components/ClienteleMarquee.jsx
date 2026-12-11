import React from 'react';
import { MEDIA } from '../assets/media';

const CLIENT_LOGOS = [
  { name: 'ABB', x: 25, y: 78, width: 150, height: 95 },
  { name: 'BHEL', x: 236, y: 75, width: 100, height: 93 },
  { name: 'MGVCL', x: 408, y: 60, width: 82, height: 109 },
  { name: 'Bajaj Electricals', x: 590, y: 58, width: 135, height: 112 },
  { name: 'Jyoti Limited', x: 21, y: 204, width: 205, height: 69 },
  { name: 'Larsen & Toubro', x: 273, y: 206, width: 220, height: 69 },
  { name: 'Crompton Greaves', x: 549, y: 207, width: 170, height: 76 },
  { name: 'Kirloskar', x: 24, y: 305, width: 145, height: 105 },
  { name: 'Sudhir', x: 220, y: 326, width: 145, height: 59 },
  { name: 'Voltamp', x: 422, y: 310, width: 107, height: 108 },
  { name: 'Shilchar Technologies', x: 583, y: 308, width: 137, height: 112 },
  { name: 'Bombardier', x: 27, y: 474, width: 206, height: 59 },
  { name: 'Schneider Electric', x: 271, y: 474, width: 208, height: 62 },
  { name: 'Electrotherm', x: 501, y: 473, width: 216, height: 68 },
  { name: 'TBEA', x: 27, y: 573, width: 151, height: 49 },
  { name: 'Raychem RPG', x: 244, y: 558, width: 253, height: 72 },
  { name: 'IMP Powers', x: 589, y: 565, width: 147, height: 65 },
  { name: 'Vijai Electrical', x: 25, y: 674, width: 217, height: 75 },
  { name: 'Suzlon', x: 276, y: 680, width: 205, height: 65 },
  { name: 'Inductotherm', x: 562, y: 669, width: 163, height: 76 },
  { name: 'EMCO', x: 28, y: 831, width: 145, height: 49 },
  { name: 'Vidhyut Electricals', x: 231, y: 768, width: 163, height: 148 },
  { name: 'Madhyanchal Vidyut Vitran Nigam', x: 410, y: 779, width: 170, height: 140 },
  { name: 'Vidyut department', x: 600, y: 779, width: 138, height: 133 },
];

const LOGO_IMAGE_SCALE = 0.68;
const LOGO_IMAGE_WIDTH = 749 * LOGO_IMAGE_SCALE;
const LOGO_IMAGE_HEIGHT = 956 * LOGO_IMAGE_SCALE;

function LogoTile({ logo, duplicate, variant }) {
  const isDark = variant === 'dark';
  const scale = isDark
    ? Math.min(52 / logo.width, 40 / logo.height)
    : LOGO_IMAGE_SCALE;
  const imageStyle = {
    width: `${logo.width * scale}px`,
    height: `${logo.height * scale}px`,
    backgroundImage: `url("${MEDIA.clienteleLogos}")`,
    backgroundSize: `${749 * scale}px ${956 * scale}px`,
    backgroundPosition: `-${logo.x * scale}px -${logo.y * scale}px`,
  };

  return (
    <div
      className={
        isDark
          ? 'flex h-[76px] w-[240px] shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-[#252629] px-3 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.72)] transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-[#2d2f33]'
          : 'flex h-28 w-[184px] shrink-0 items-center justify-center rounded-2xl border border-silver-200/90 bg-white px-3 shadow-[0_8px_24px_-18px_rgba(10,22,40,0.38)] transition duration-300 hover:-translate-y-1 hover:border-royal-500/30 hover:shadow-card-hover'
      }
      aria-hidden={duplicate || undefined}
    >
      {isDark ? (
        <>
          <span className="flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-silver-200/80 bg-white p-1">
            <span className="block shrink-0 bg-no-repeat" style={imageStyle} />
          </span>
          <span className="line-clamp-2 text-xs font-semibold leading-4 text-white">
            {logo.name}
          </span>
        </>
      ) : (
        <span
          role={duplicate ? undefined : 'img'}
          aria-label={duplicate ? undefined : logo.name}
          className="block shrink-0 bg-no-repeat"
          style={{
            width: `${logo.width * LOGO_IMAGE_SCALE}px`,
            height: `${logo.height * LOGO_IMAGE_SCALE}px`,
            backgroundImage: `url("${MEDIA.clienteleLogos}")`,
            backgroundSize: `${LOGO_IMAGE_WIDTH}px ${LOGO_IMAGE_HEIGHT}px`,
            backgroundPosition: `-${logo.x * LOGO_IMAGE_SCALE}px -${logo.y * LOGO_IMAGE_SCALE}px`,
          }}
        />
      )}
    </div>
  );
}

function LogoMarqueeRow({ logos, direction, variant }) {
  return (
    <div
      className={`client-marquee overflow-hidden py-2 ${
        variant === 'dark' ? 'bg-gradient-to-r from-[#17181a] via-[#222326] to-[#17181a] py-3' : ''
      }`}
      style={{
        maskImage: 'linear-gradient(90deg, transparent 0%, #000 2%, #000 98%, transparent 100%)',
      }}
    >
      <div className={`client-marquee-track client-marquee-track--${direction}`}>
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="client-marquee-group"
            aria-hidden={copy === 1 || undefined}
          >
            {logos.map((logo) => (
              <LogoTile
                key={`${copy}-${logo.name}`}
                logo={logo}
                duplicate={copy === 1}
                variant={variant}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ClienteleMarquee() {
  return (
    <div className="space-y-2 bg-[#17181a] py-2">
      <LogoMarqueeRow logos={CLIENT_LOGOS.slice(0, 12)} direction="left" variant="dark" />
      <LogoMarqueeRow logos={CLIENT_LOGOS.slice(12)} direction="right" variant="dark" />
    </div>
  );
}
