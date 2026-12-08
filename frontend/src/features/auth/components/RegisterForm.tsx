import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { CheckboxField } from '@/components/ui/CheckboxField';
import { PasswordField } from '@/components/ui/PasswordField';
import { TextField } from '@/components/ui/TextField';
import {
  isApiError,
  registerFormSchema,
  type RegisterFormInput,
  type RegisterFormOutput,
} from '@/services';
import type { User } from '@/types/auth';
import { useAuth } from '../authContext';
import { registerErrorMessage } from '../authMessages';
import { PasswordRequirements } from './PasswordRequirements';

interface RegisterFormProps {
  onSuccess: (user: User) => void;
}

const FIELDS = ['fullName', 'email', 'phone', 'password', 'consentAccepted'] as const;

/** Registro de clientes: datos mínimos para agendar visitas y contactarlos (Ley 1581). */
export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const { register: registerAccount } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormInput, unknown, RegisterFormOutput>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: { fullName: '', email: '', phone: '', password: '', consentAccepted: false },
    mode: 'onTouched',
  });
  const [password = '', email = '', fullName = ''] = useWatch({
    control,
    name: ['password', 'email', 'fullName'],
  });

  const onSubmit = async (values: RegisterFormOutput) => {
    setServerError(null);
    try {
      onSuccess(await registerAccount({ ...values, consentAccepted: true }));
    } catch (error) {
      if (isApiError(error) && error.code === 'VALIDATION') {
        FIELDS.forEach((field) => {
          const msg = error.fieldErrors?.[field]?.[0];
          if (msg) setError(field, { message: msg });
        });
      }
      setServerError(registerErrorMessage(error));
    }
  };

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
          label="Correo electrónico"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={120}
          error={errors.email?.message}
          {...register('email')}
        />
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
      </div>
      <PasswordField
        label="Contraseña"
        autoComplete="new-password"
        maxLength={128}
        error={errors.password?.message}
        hint={<PasswordRequirements password={password} email={email} fullName={fullName} />}
        {...register('password')}
      />
      <CheckboxField
        error={errors.consentAccepted?.message}
        {...register('consentAccepted')}
        label={
          <>
            Autorizo el tratamiento de mis datos personales para gestionar mi cuenta y mis visitas,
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
        size="lg"
        disabled={isSubmitting}
        className="w-full sm:w-auto sm:self-start"
      >
        {isSubmitting ? 'Creando cuenta…' : 'Crear mi cuenta'}
      </Button>
    </form>
  );
}
