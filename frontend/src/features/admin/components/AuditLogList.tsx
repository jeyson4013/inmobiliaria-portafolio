import { Badge } from '@/components/ui/Badge';
import type { AuditAction, AuditLogEntry } from '@/types/auth';

const ACTION_LABELS: Record<AuditAction, { text: string; alert: boolean }> = {
  'auth.login': { text: 'Inicio de sesión', alert: false },
  'auth.logout': { text: 'Cierre de sesión', alert: false },
  'auth.login_failed': { text: 'Intento fallido', alert: true },
  'auth.locked': { text: 'Cuenta bloqueada', alert: true },
  'demo.reset': { text: 'Demo reiniciada', alert: false },
};

const DATE = new Intl.DateTimeFormat('es-CO', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'America/Bogota',
});

const ROLE = { admin: 'Admin', user: 'Cliente' } as const;

/** Tabla en escritorio, tarjetas en el celular (sin scroll horizontal a 320 px). */
export function AuditLogList({ entries }: { entries: AuditLogEntry[] }) {
  return (
    <>
      <table className="hidden w-full overflow-hidden rounded-2xl bg-white text-left ring-1 ring-linea md:table">
        <caption className="sr-only">
          Registros de auditoría, del más reciente al más antiguo
        </caption>
        <thead className="bg-niebla text-sm text-tierra">
          <tr>
            <th scope="col" className="px-4 py-3">
              Fecha
            </th>
            <th scope="col" className="px-4 py-3">
              Acción
            </th>
            <th scope="col" className="px-4 py-3">
              Cuenta
            </th>
            <th scope="col" className="px-4 py-3">
              Detalle
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e) => (
            <tr key={e.id} className="border-t border-linea">
              <td className="px-4 py-3 whitespace-nowrap">
                <time dateTime={e.createdAt}>{DATE.format(new Date(e.createdAt))}</time>
              </td>
              <td className="px-4 py-3">
                <Badge tone={ACTION_LABELS[e.action].alert ? 'alerta' : 'neutral'}>
                  {ACTION_LABELS[e.action].text}
                </Badge>
              </td>
              <td className="px-4 py-3 break-all">
                {e.actorEmail}
                {e.actorRole && <span className="text-tierra"> · {ROLE[e.actorRole]}</span>}
              </td>
              <td className="px-4 py-3 text-tierra">{e.detail ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="flex flex-col gap-3 md:hidden">
        {entries.map((e) => (
          <li key={e.id} className="rounded-2xl bg-white p-4 ring-1 ring-linea">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge tone={ACTION_LABELS[e.action].alert ? 'alerta' : 'neutral'}>
                {ACTION_LABELS[e.action].text}
              </Badge>
              <time dateTime={e.createdAt} className="text-sm text-tierra">
                {DATE.format(new Date(e.createdAt))}
              </time>
            </div>
            <p className="mt-2 font-bold break-all">{e.actorEmail}</p>
            <p className="text-sm text-tierra">
              {e.actorRole ? ROLE[e.actorRole] : 'Cuenta no registrada'}
              {e.detail && ` · ${e.detail}`}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
