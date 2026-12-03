import {
  ExternalLink,
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { GalleryPhoto } from '../components/MediaFrame.tsx';
import { ImageRevealFrame, RevealBlock } from '../components/MotionReveal.tsx';
import { TypewriterHeading } from '../components/TypewriterHeading.tsx';
import { buildDirectWhatsAppUrl } from '../lib/whatsapp.ts';
import type { GalleryItem, InstitutionalSettings } from '../types.ts';

interface ContactPageProps {
  settings: InstitutionalSettings;
  gallery: GalleryItem[];
  onOpenEvaluation: (procedureName?: string) => void;
}

export function ContactPage({
  settings,
  gallery,
  onOpenEvaluation,
}: ContactPageProps) {
  const directWa = buildDirectWhatsAppUrl(settings.whatsapp_digits);
  const spaceImage =
    gallery.find((g) => g.image_url.includes('real_recepcao_marca_nf'))
      ?.image_url ||
    gallery.find((g) => g.image_url.includes('real_recepcao'))?.image_url ||
    gallery[0]?.image_url ||
    settings.hero_image_url;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <RevealBlock>
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#596C67] font-medium">
              Atendimento e Localização
            </p>
            <TypewriterHeading
              as="h1"
              text={`${settings.clinic_name} — ${settings.unit_label}`}
              speedMs={28}
              className="mt-2 font-serif text-3xl sm:text-5xl text-[#14302B] leading-tight"
            />
            <p className="mt-4 text-base text-[#596C67] leading-relaxed">
              Converse diretamente com nossa equipe pelo WhatsApp oficial ou
              solicite sua avaliação presencial.
            </p>
          </div>
        </RevealBlock>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <RevealBlock className="lg:col-span-6">
            <div className="h-full p-6 sm:p-8 rounded-2xl border border-[#14302B]/12 bg-white/86 backdrop-blur-xs nf-depth-card flex flex-col justify-between gap-6">
              <div className="space-y-6">
                <div>
                  <TypewriterHeading
                    as="h2"
                    text="Endereço da Unidade"
                    className="text-xs uppercase tracking-wider text-[#596C67] font-sans font-medium"
                  />
                  <p className="mt-1.5 font-serif text-xl text-[#14302B] leading-snug">
                    {settings.address}
                  </p>
                  <a
                    href={settings.maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#14302B]/20 text-xs font-medium text-[#14302B] hover:bg-[#14302B]/5 transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Abrir localização no Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </div>

                <div className="pt-5 border-t border-[#14302B]/10">
                  <TypewriterHeading
                    as="h2"
                    text="WhatsApp Comercial"
                    className="text-xs uppercase tracking-wider text-[#596C67] font-sans font-medium"
                  />
                  <p className="mt-1.5 text-lg font-medium text-[#14302B] tabular-nums">
                    {settings.whatsapp}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={directWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-[#14302B] text-xs font-semibold hover:brightness-95 transition-all shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Conversar pelo WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onOpenEvaluation()}
                      className="inline-flex items-center px-4 py-2.5 rounded-xl bg-[#14302B] text-[#FBF7F3] text-xs font-medium hover:bg-[#1D433C] nf-btn-depth"
                    >
                      Agendar Minha Avaliação
                    </button>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#14302B]/10">
                  <TypewriterHeading
                    as="h2"
                    text="Informações de Atendimento"
                    className="text-xs uppercase tracking-wider text-[#596C67] font-sans font-medium"
                  />
                  <p className="mt-1.5 text-sm text-[#14302B]/85 leading-relaxed">
                    {settings.attendance_info}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#14302B]/10 flex flex-wrap gap-5">
                  <a
                    href={settings.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#14302B] hover:underline underline-offset-4"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Instagram {settings.instagram}</span>
                  </a>

                  <a
                    href={settings.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#14302B] hover:underline underline-offset-4"
                  >
                    <Globe className="w-4 h-4" />
                    <span>Site institucional</span>
                  </a>
                </div>
              </div>
            </div>
          </RevealBlock>

          <ImageRevealFrame delay={0.1} className="lg:col-span-6">
            <div className="h-full rounded-2xl overflow-hidden border border-[#14302B]/12 bg-white/86 backdrop-blur-xs nf-depth-card flex flex-col">
              <GalleryPhoto
                src={spaceImage}
                alt={`Recepção da unidade ${settings.clinic_name} ${settings.unit_label}`}
                aspectClass="aspect-[4/5] lg:flex-1"
              />
              <div className="p-6 border-t border-[#14302B]/10">
                <p className="text-xs text-[#596C67]">
                  Unidade {settings.unit_label} · Bairro Barcelona
                </p>
                <TypewriterHeading
                  as="h2"
                  text="Recepção preparada para receber você com tranquilidade e privacidade."
                  className="mt-1 font-serif text-lg text-[#14302B]"
                />
              </div>
            </div>
          </ImageRevealFrame>
        </div>
      </div>
    </div>
  );
}
