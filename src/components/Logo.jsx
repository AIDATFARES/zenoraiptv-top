'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Z monogram on a rose tile (same drawing as public/brand/zenora-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="14" fill="#f0708f" />
      <path d="M16 18h32v7L26 43h22v7H16v-7l22-18H16z" fill="#0b2230" />
      <circle cx="48" cy="17" r="4.5" fill="#e6d2a8" />
    </svg>
  );
}

/** Zenora IPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Zenora IPTV — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Zenora</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
