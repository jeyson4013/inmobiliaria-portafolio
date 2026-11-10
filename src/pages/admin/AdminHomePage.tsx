import { CalendarDays, ChartColumn, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/components/layout/PageMeta';
import { useAuth } from '@/features/auth/authContext';

const MODULES = [
  {
    icon: ClipboardList,
    title: 'Bitácora de auditoría',
    text: 'Ingresos, cierres de sesión, intentos fallidos y bloqueos de cuentas.',
    to: '/admin/bitacora',
  },
  {
    icon: CalendarDays,
    title: 'Agenda de visitas',
    text: 'Calendario de visitas por día, semana y mes. Disponible en la próxima fase.',
  },
  {
    icon: ChartColumn,
    title: 'Indicadores',
    text: 'Vistas, leads, visitas y cierres por inmueble. Disponible en una fase posterior.',
  },
];

export function AdminHomePage() {
  const { user } = useAuth();
  return (
    <>
      <PageMeta title="Panel de administración" noIndex />
      <h1 className="text-[2rem] sm:text-4xl">Panel de administración</h1>
      <p className="mt-2 text-tierra">Hola, {user?.fullName}. ¿Qué quieres revisar hoy?</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {MODULES.map(({ icon: Icon, title, text, to }) => {
          const body = (
            <>
              <Icon aria-hidden="true" className="size-7 text-montana" />
              <h2 className="mt-3 text-xl">{title}</h2>
              <p className="mt-1 text-tierra">{text}</p>
            </>
          );
          return (
            <li key={title}>
              {to ? (
                <Link
                  to={to}
                  className="block h-full rounded-2xl bg-white p-5 ring-1 ring-linea transition-shadow hover:shadow-md"
                >
                  {body}
                </Link>
              ) : (
                <div className="h-full rounded-2xl border-2 border-dashed border-linea p-5">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
