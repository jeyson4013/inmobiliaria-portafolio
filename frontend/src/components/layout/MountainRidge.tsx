/**
 * Silueta de las montañas del Valle de Aburrá en tres capas.
 * Elemento de identidad: une el contenido con el footer.
 */
export function MountainRidge() {
  return (
    <svg
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block h-20 w-full sm:h-32"
    >
      <path
        fill="#9fb89c"
        d="M0 98 L120 62 L210 84 L330 34 L450 76 L560 50 L680 88 L790 40 L900 70 L1010 28 L1130 72 L1250 46 L1360 80 L1440 58 V160 H0Z"
      />
      <path
        fill="#4e7a5a"
        d="M0 122 L140 92 L260 112 L380 78 L520 108 L640 86 L760 118 L880 90 L1000 112 L1120 82 L1260 110 L1360 94 L1440 104 V160 H0Z"
      />
      <path
        fill="#1f3b2d"
        d="M0 140 L180 124 L320 138 L470 118 L620 136 L780 122 L930 140 L1080 124 L1230 138 L1360 126 L1440 134 V160 H0Z"
      />
    </svg>
  );
}
