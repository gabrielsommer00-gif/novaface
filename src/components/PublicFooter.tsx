import { ExternalLink, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { buildDirectWhatsAppUrl } from '../lib/whatsapp.ts';
import type { InstitutionalSettings } from '../types.ts';
import { NovaFaceLogo } from './NovaFaceLogo.tsx';

interface PublicFooterProps {
  settings: InstitutionalSettings;
  onNavigate: (path: string) => void;
}

export function PublicFooter({ settings, onNavigate }: PublicFooterProps) {
  const whatsappUrl = buildDirectWhatsAppUrl(settings.whatsapp_digits);

  return (
    <footer className="bg-[#14302B] text-[#FBF7F3] border-t border-[#14302B]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FBF7F3]/15">
          <div className="md:col-span-5 space-y-4">
            <NovaFaceLogo
              logoUrl={settings.logo_url}
              size="md"
              variant="light"
            />
            <p className="text-sm text-[#C9E8D7] leading-relaxed max-w-sm">
              Estética facial, estética corporal, tecnologias a laser, saúde,
              bem-estar e odontologia estética em {settings.unit_label}.
            </p>
            <p className="font-script text-2xl text-[#C2A46D]">
              Cuidado e naturalidade.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-[#C9E8D7]/80 font-sans font-medium">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FBF7F3]/85">
              {[
                { label: 'Início', path: '/' },
                { label: 'Tratamentos', path: '/tratamentos' },
                { label: 'Nossos Especialistas', path: '/especialistas' },
                { label: 'Nosso Espaço', path: '/nosso-espaco' },
                { label: 'Sobre a NovaFace', path: '/sobre' },
                { label: 'Contato e Localização', path: '/contato' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="hover:text-[#C9E8D7] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs uppercase tracking-widest text-[#C9E8D7]/80 font-sans font-medium">
              Unidade {settings.unit_label}
            </h3>
            <p className="text-sm text-[#FBF7F3]/85 leading-relaxed">
              {settings.address}
            </p>
            <p className="text-xs text-[#C9E8D7]/85 leading-relaxed">
              {settings.attendance_info}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#25D366]/15 border border-[#25D366]/40 text-xs font-medium text-[#C9E8D7] hover:bg-[#25D366]/25 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>{settings.whatsapp}</span>
              </a>

              <a
                href={settings.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#FBF7F3]/20 text-xs font-medium text-[#FBF7F3] hover:bg-[#FBF7F3]/10 transition-colors whitespace-nowrap"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>{settings.instagram}</span>
              </a>

              <a
                href={settings.maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#FBF7F3]/20 text-xs font-medium text-[#FBF7F3] hover:bg-[#FBF7F3]/10 transition-colors whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#C9E8D7]/75">
          <p>
            © {new Date().getFullYear()} NovaFace — {settings.unit_label}.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/privacidade"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacidade');
              }}
              className="hover:text-[#FBF7F3] transition-colors"
            >
              Privacidade e LGPD
            </a>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/admin');
              }}
              className="hover:text-[#FBF7F3] transition-colors"
            >
              NovaFace Gestão
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
