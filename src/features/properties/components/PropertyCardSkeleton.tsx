/** Silueta de tarjeta mientras carga: el usuario ve que algo viene, sin saltos de diseño. */
export function PropertyCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex animate-pulse flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-linea"
    >
      <div className="aspect-[4/3] bg-montana-100" />
      <div className="flex flex-col gap-3 p-5">
        <div className="h-7 w-2/3 rounded bg-montana-100" />
        <div className="h-5 w-full rounded bg-montana-100" />
        <div className="h-4 w-1/2 rounded bg-montana-100" />
        <div className="mt-2 h-4 w-full rounded bg-montana-100" />
      </div>
    </div>
  );
}
