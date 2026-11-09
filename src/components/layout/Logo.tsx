import { Link } from 'react-router-dom';
import { site } from '@/config/site';

/** Marca provisional (texto + techo). Reemplazar por el logo real cuando exista. */
export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label={`${site.name}, inicio`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8 shrink-0 sm:size-9">
        <path
          d="M3 17 16 5l13 12"
          fill="none"
          stroke="#e8b23a"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M8 16v11h16V16"
          fill="none"
          stroke={inverted ? '#fff' : '#1f3b2d'}
          strokeWidth="3"
        />
        <rect x="13.5" y="20" width="5" height="7" fill="#a24a2c" />
      </svg>
      <span
        className={`font-display text-lg leading-none font-bold tracking-tight whitespace-nowrap sm:text-xl ${inverted ? 'text-white' : 'text-bosque'}`}
      >
        {site.name}
      </span>
    </Link>
  );
}
