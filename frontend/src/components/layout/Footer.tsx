import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { site } from '@/config/site';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from '@/utils/whatsapp';
import { Container } from '../ui/Container';
import { Logo } from './Logo';
import { MAIN_NAV } from './navigation';
import { MountainRidge } from './MountainRidge';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ withBottomBar = false }: { withBottomBar?: boolean }) {
  return (
    <footer className="mt-8">
      <MountainRidge />
      <div
        className={`bg-bosque text-white/85 ${withBottomBar ? 'pb-28 lg:pb-10' : 'pb-24 md:pb-10'}`}
      >
        <Container className="grid gap-10 pt-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
            <Logo inverted />
            <p className="max-w-sm">
              Te ayudamos a encontrar apartamento en Medellín: visitas, papeles y negociación, de
              principio a fin.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-lg text-white">Explora</h2>
            <ul className="flex flex-col gap-2">
              {MAIN_NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-guayacan">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-lg text-white">Hablemos</h2>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-guayacan"
                >
                  <MessageCircle aria-hidden="true" className="size-5 text-guayacan" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 break-all hover:text-guayacan"
                >
                  <Mail aria-hidden="true" className="size-5 text-guayacan" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-5 text-guayacan" />
                {site.city}
              </li>
            </ul>
            <p className="mt-3 text-sm text-white/65">{site.schedule}</p>
          </div>
        </Container>

        <Container className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/65 sm:flex-row sm:justify-between">
          <p>
            © {CURRENT_YEAR} {site.name}
          </p>
          <Link to="/politica-de-datos" className="underline hover:text-guayacan">
            Política de tratamiento de datos personales
          </Link>
        </Container>
      </div>
    </footer>
  );
}
