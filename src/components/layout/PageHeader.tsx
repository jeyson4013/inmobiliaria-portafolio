import type { ReactNode } from 'react';
import { Container } from '../ui/Container';

interface PageHeaderProps {
  title: string;
  intro?: string;
  children?: ReactNode;
}

/** Encabezado estándar de página interna. */
export function PageHeader({ title, intro, children }: PageHeaderProps) {
  return (
    <section className="border-b border-linea bg-white">
      <Container className="py-8 sm:py-14">
        <h1 className="text-[2rem] sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-tierra">{intro}</p>}
        {children && <div className="mt-6">{children}</div>}
      </Container>
    </section>
  );
}
