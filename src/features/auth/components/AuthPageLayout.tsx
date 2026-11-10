import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';

interface AuthPageLayoutProps {
  title: string;
  intro: string;
  children: ReactNode;
  /** Columna lateral en escritorio (debajo en el celular). */
  aside?: ReactNode;
}

/** Estructura común de /ingresar y /registro: formulario a la izquierda, ayuda a la derecha. */
export function AuthPageLayout({ title, intro, children, aside }: AuthPageLayoutProps) {
  return (
    <Container className="grid gap-8 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
      <section className="rounded-2xl bg-white p-5 ring-1 ring-linea sm:p-8">
        <h1 className="text-[2rem] sm:text-4xl">{title}</h1>
        <p className="mt-2 mb-6 text-tierra">{intro}</p>
        {children}
      </section>
      {aside && <aside className="flex flex-col gap-6">{aside}</aside>}
    </Container>
  );
}
