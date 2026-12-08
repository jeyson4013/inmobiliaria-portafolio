import { useEffect, useEffectEvent, useState } from 'react';
import { Search } from 'lucide-react';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';

interface SearchInputProps {
  value: string;
  onSearch: (value: string) => void;
}

/** Búsqueda libre por barrio o palabra; consulta 400 ms después de dejar de escribir. */
export function SearchInput({ value, onSearch }: SearchInputProps) {
  const [text, setText] = useState(value);
  const [syncedValue, setSyncedValue] = useState(value);

  // Si el filtro cambia desde fuera (ej. "Limpiar filtros"), sincroniza el campo.
  if (value !== syncedValue) {
    setSyncedValue(value);
    if (value !== text.trim()) setText(value);
  }

  const debounced = useDebouncedValue(text);
  const emit = useEffectEvent((next: string) => {
    if (next !== value) onSearch(next);
  });
  useEffect(() => emit(debounced.trim()), [debounced]);

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="buscar-inmueble" className="font-bold">
        Barrio o palabra clave
      </label>
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-tierra"
        />
        <input
          id="buscar-inmueble"
          type="search"
          inputMode="search"
          maxLength={60}
          placeholder="Ej: Laureles, Provenza"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="h-12 w-full rounded-lg border-2 border-linea bg-white pr-3 pl-10 text-base text-bosque placeholder:text-tierra/60 focus:border-montana"
        />
      </div>
    </div>
  );
}
