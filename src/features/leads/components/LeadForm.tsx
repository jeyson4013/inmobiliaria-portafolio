import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { CheckboxField } from '@/components/ui/CheckboxField';
import { TextareaField } from '@/components/ui/TextareaField';
import { TextField } from '@/components/ui/TextField';
import {
  getUserMessage,
  isApiError,
  leadFormSchema,
  leadService,
  type LeadFormInput,
  type LeadFormOutput,
} from '@/services';
import type { LeadSource } from '@/types/lead';
import { LeadSuccess } from './LeadSuccess';

interface LeadFormProps {
  source: LeadSource;
  propertyId?: string;
  /** Mensaje sugerido (ej. el inmueble que está viendo). */
  defaultMessage?: string;
  /** Mensaje de WhatsApp para el botón de la confirmación. */
  whatsappMessage?: string;
}

const FIELDS = ['fullName', 'phone', 'email', 'message'] as const;

function rateLimitText(seconds?: number): string {
  const minutes = seconds ? Math.ceil(seconds / 60) : undefined;
  return minutes
    ? `Ya enviaste varias solicitudes. Puedes intentar de nuevo en ${minutes} ${minutes === 1 ? 'minuto' : 'minutos'}, o escribirnos por WhatsApp.`
    : 'Ya enviaste varias solicitudes. Intenta más tarde o escríbenos por WhatsApp.';
}

/** Formulario de contacto: valida en el navegador, el servicio vuelve a validar (como hará el backend). */
export function LeadForm({
  source,
  propertyId,
  defaultMessage = '',
  whatsappMessage,
}: LeadFormProps) {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormInput, unknown, LeadFormOutput>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      message: defaultMessage,
      consentAccepted: false,
      website: '',
    },
    mode: 'onTouched',
  });

  const onSubmit = async (values: LeadFormOutput) => {
    setServerError(null);
    const firstName = values.fullName.split(' ')[0] ?? values.fullName;
    // Honeypot lleno = bot: simulamos éxito sin enviar nada.
    if (values.website) {
      setSentTo(firstName);
      return;
    }
    try {
      await leadService.create({
        fullName: values.fullName,
        phone: values.phone,
        email: values.email,
        message: values.message || undefined,
        propertyId,
        source,
        consentAccepted: true,
      });
      setSentTo(firstName);
    } catch (error) {
      if (isApiError(error) && error.code === 'VALIDATION' && error.fieldErrors) {
        FIELDS.forEach((field) => {
          const msg = error.fieldErrors?.[field]?.[0];
          if (msg) setError(field, { message: msg });
        });
        setServerError('Revisa los campos marcados.');
      } else if (isApiError(error) && error.code === 'RATE_LIMITED') {
        setServerError(rateLimitText(error.retryAfterSeconds));
      } else {
        setServerError(getUserMessage(error));
      }
    }
  };

  if (sentTo) {
    return (
      <LeadSuccess
        firstName={sentTo}
        whatsappMessage={whatsappMessage}
        onReset={() => {
          reset();
          setSentTo(null);
        }}
      />
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <TextField
        label="Nombre completo"
        autoComplete="name"
        maxLength={80}
        error={errors.fullName?.message}
        {...register('fullName')}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Celular (WhatsApp)"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="300 123 4567"
          maxLength={20}
          error={errors.phone?.message}
          {...register('phone')}
        />
        <TextField
          label="Correo electrónico"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="tucorreo@ejemplo.com"
          maxLength={120}
          error={errors.email?.message}
          {...register('email')}
        />
      </div>
      <TextareaField
        label="¿Qué necesitas? (opcional)"
        maxLength={1000}
        placeholder="Ej: Busco 3 habitaciones en Laureles, máximo $500 millones"
        error={errors.message?.message}
        {...register('message')}
      />

      {/* Honeypot: invisible para personas, los bots lo llenan */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`website-${source}`}>Sitio web</label>
        <input
          id={`website-${source}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <CheckboxField
        error={errors.consentAccepted?.message}
        {...register('consentAccepted')}
        label={
          <>
            Autorizo el tratamiento de mis datos personales para ser contactado sobre inmuebles,
            según la{' '}
            <Link
              to="/politica-de-datos"
              target="_blank"
              className="font-bold text-bosque underline"
            >
              política de tratamiento de datos
            </Link>{' '}
            (Ley 1581 de 2012).
          </>
        }
      />

      {serverError && (
        <p role="alert" className="rounded-lg bg-ladrillo/10 p-4 font-bold text-ladrillo">
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        variant="contact"
        size="lg"
        disabled={isSubmitting}
        className="w-full sm:w-auto sm:self-start"
      >
        {isSubmitting && (
          <span
            aria-hidden="true"
            className="size-5 animate-spin rounded-full border-3 border-bosque/30 border-t-bosque"
          />
        )}
        {isSubmitting ? 'Enviando…' : 'Quiero que me contacten'}
      </Button>
    </form>
  );
}
