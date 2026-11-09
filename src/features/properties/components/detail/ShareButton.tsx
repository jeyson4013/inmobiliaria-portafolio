import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

/** Compartir la ficha (hoja nativa en celular; copiar enlace en escritorio). Difusión gratuita. */
export function ShareButton({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    if (navigator.share) {
      await navigator.share({ title, url }).catch(() => undefined);
      return;
    }
    await navigator.clipboard?.writeText(url).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <Button variant="ghost" onClick={share} className="w-full">
      {copied ? (
        <Check aria-hidden="true" className="size-5" />
      ) : (
        <Share2 aria-hidden="true" className="size-5" />
      )}
      <span aria-live="polite">{copied ? 'Enlace copiado' : 'Compartir'}</span>
    </Button>
  );
}
