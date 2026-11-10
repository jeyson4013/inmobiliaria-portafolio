import { useState } from 'react';
import { ClipboardList, TriangleAlert } from 'lucide-react';
import { PageMeta } from '@/components/layout/PageMeta';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import { StateMessage } from '@/components/ui/StateMessage';
import { AuditLogList } from '@/features/admin/components/AuditLogList';
import { Pagination } from '@/features/properties/components/Pagination';
import { useAsync } from '@/hooks/useAsync';
import { auditLogService, getUserMessage } from '@/services';

export function AuditLogPage() {
  const [page, setPage] = useState(1);
  const { state, retry } = useAsync(`audit-${page}`, () => auditLogService.list(page));

  return (
    <>
      <PageMeta title="Bitácora de auditoría" noIndex />
      <h1 className="text-[2rem] sm:text-4xl">Bitácora de auditoría</h1>
      <p className="mt-2 mb-6 text-tierra">
        Quién hizo qué y cuándo. Los correos de clientes se muestran enmascarados.
      </p>

      {state.status === 'error' && (
        <StateMessage
          icon={TriangleAlert}
          tone="error"
          title="No pudimos cargar la bitácora"
          description={getUserMessage(state.error)}
          action={<Button onClick={retry}>Reintentar</Button>}
        />
      )}
      {state.status === 'loading' && !state.data && <Spinner label="Cargando bitácora…" />}
      {state.data && state.data.items.length === 0 && (
        <StateMessage
          icon={ClipboardList}
          title="Todavía no hay registros"
          description="Aquí aparecerán los ingresos, cierres de sesión e intentos fallidos."
        />
      )}
      {state.data && state.data.items.length > 0 && (
        <div aria-busy={state.status === 'loading'} className="flex flex-col gap-6">
          <AuditLogList entries={state.data.items} />
          <Pagination
            page={state.data.page}
            totalPages={state.data.totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </>
  );
}
