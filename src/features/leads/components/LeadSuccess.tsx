import { useEffect, useRef } from 'react';
import { CircleCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { WhatsAppButton } from './WhatsAppButton';

interface LeadSuccessProps {
  firstName: string;
  whatsappMessage?: string;
  onReset: () => void;
}

/** Confirmación: el foco se mueve aquí para que lectores de pantalla lo anuncien. */
export function LeadSuccess({ firstName, whatsappMessage, onReset }: LeadSuccessProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => titleRef.current?.focus(), []);

  return (
    <div className="flex flex-col items-start gap-4 rounded-2xl bg-montana-100 p-6 sm:p-8">
      <CircleCheck aria-hidden="true" className="size-10 text-montana" />
      <h3 ref={titleRef} tabIndex={-1} className="text-2xl focus:outline-none">
        ¡Gracias, {firstName}! Recibimos tus datos
      </h3>
      <p className="max-w-prose text-tierra">
        Un asesor te contactará por WhatsApp o llamada en horario de oficina. Si quieres adelantar
        la conversación, escríbenos ahora.
      </p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <WhatsAppButton
          label="Escribir ahora"
          message={whatsappMessage}
          className="w-full sm:w-auto"
        />
        <Button variant="ghost" onClick={onReset} className="w-full sm:w-auto">
          Enviar otra solicitud
        </Button>
      </div>
    </div>
  );
}
