import { ArrowLeft, ExternalLink, MessageCircle, UserCheck } from 'lucide-react';
import { BeforeAfterSection } from '../components/BeforeAfterSection.tsx';
import { TreatmentVisual } from '../components/MediaFrame.tsx';
import { ImageRevealFrame, RevealBlock } from '../components/MotionReveal.tsx';
import { TypewriterHeading } from '../components/TypewriterHeading.tsx';
import {
  getCategoryShowcaseMeta,
  resolveBeforeAfterCategoryForTreatment,
} from '../lib/categoryMedia.ts';
import { buildDirectWhatsAppUrl } from '../lib/whatsapp.ts';
import type {
  BeforeAfterCase,
  InstitutionalSettings,
  Treatment,
} from '../types.ts';

interface TreatmentDetailPageProps {
  slug: string;
  treatments: Treatment[];
  beforeAfterCases: BeforeAfterCase[];
  settings: InstitutionalSettings;
  onNavigate: (path: string) => void;
  onOpenEvaluation: (procedureName?: string) => void;
}

export function TreatmentDetailPage({
  slug,
  treatments,
  beforeAfterCases,
  settings,
  onNavigate,
  onOpenEvaluation,
}: TreatmentDetailPageProps) {
  const treatment = treatments.find((t) => t.slug === slug && t.is_active);

  if (!treatment) {
    return (
      <div className="py-20 px-4 sm:px-6 mx-auto max-w-[900px] text-center space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-[#596C67]">
          Catálogo NovaFace
        </p>
        <TypewriterHeading
          as="h1"
          text="Tratamento não encontrado"
          className="font-serif text-3xl text-[#14302B]"
        />
        <p className="text-sm text-[#596C67]">
          Este procedimento pode ter sido atualizado ou estar temporariamente
          desativado pela administração.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/tratamentos')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#14302B] text-[#FBF7F3] text-sm font-medium nf-btn-depth"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para Tratamentos</span>
        </button>
      </div>
    );
  }

  const categoryMeta = getCategoryShowcaseMeta(treatment.category);
  const displayImageUrl =
    treatment.image_url || categoryMeta.imageUrl;
  const beforeAfterCategory =
    resolveBeforeAfterCategoryForTreatment(treatment);

  const directWa = buildDirectWhatsAppUrl(
    settings.whatsapp_digits,
    `Olá, equipe NovaFace! Gostaria de receber informações sobre o procedimento: ${treatment.name}.`
  );

  return (
    <div>
      <div className="py-10 sm:py-16 border-b border-[#14302B]/10">
        <div className="mx-auto max-w-[1050px] px-4 sm:px-6">
          <button
            type="button"
            onClick={() => onNavigate('/tratamentos')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#596C67] hover:text-[#14302B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para Conheça Nossos Tratamentos</span>
          </button>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <ImageRevealFrame className="lg:col-span-5 space-y-3">
              <div className="rounded-2xl overflow-hidden border border-[#14302B]/12 bg-white nf-depth-card">
                <TreatmentVisual
                  title={treatment.name}
                  category={treatment.category}
                  imageUrl={displayImageUrl}
                  imageKind={treatment.image_kind}
                  aspectClass="aspect-[4/3]"
                />
              </div>
              <p className="text-xs text-[#596C67] italic">
                {treatment.image_url &&
                treatment.image_kind === 'authorized_photo'
                  ? 'Fotografia autorizada pela unidade NovaFace.'
                  : 'Imagem ilustrativa editorial — cada caso é avaliado individualmente.'}
              </p>
            </ImageRevealFrame>

            <RevealBlock className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#596C67]">
                  <span>{treatment.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {treatment.status === 'available'
                      ? 'Disponível para avaliação'
                      : treatment.status === 'on_request'
                        ? 'Disponibilidade sob consulta'
                        : 'Temporariamente indisponível'}
                  </span>
                </div>

                <TypewriterHeading
                  as="h1"
                  text={treatment.name}
                  speedMs={28}
                  className="mt-2 font-serif text-3xl sm:text-4xl text-[#14302B] leading-tight"
                />

                <p className="mt-4 text-base text-[#14302B]/85 leading-relaxed">
                  {treatment.short_description}
                </p>
              </div>

              <div className="pt-6 border-t border-[#14302B]/10 space-y-3">
                <TypewriterHeading
                  as="h2"
                  text="Informações Institucionais"
                  className="font-serif text-xl text-[#14302B]"
                />
                <p className="text-sm sm:text-base text-[#596C67] leading-relaxed">
                  {treatment.approved_info}
                </p>
              </div>

              {treatment.professional_name && (
                <div className="p-5 rounded-2xl bg-[#F5EFE8]/55 backdrop-blur-xs border border-[#14302B]/10 nf-depth-card flex items-start gap-3.5">
                  <UserCheck className="w-5 h-5 text-[#14302B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#596C67]">
                      Profissional Responsável
                    </p>
                    <TypewriterHeading
                      as="h3"
                      text={treatment.professional_name}
                      className="mt-1 font-serif text-lg text-[#14302B]"
                    />
                    <p className="text-xs text-[#596C67]">
                      {treatment.professional_role}
                      {treatment.professional_registry
                        ? ` · ${treatment.professional_registry}`
                        : ''}
                    </p>
                  </div>
                </div>
              )}

              <div className="p-6 sm:p-7 rounded-2xl border border-[#14302B]/12 bg-white/86 backdrop-blur-xs nf-depth-card space-y-4">
                <div>
                  <TypewriterHeading
                    as="h2"
                    text="Orientação para Avaliação"
                    className="font-serif text-xl text-[#14302B]"
                  />
                  <p className="mt-2 text-sm text-[#596C67] leading-relaxed">
                    {treatment.evaluation_guidance}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  {treatment.status !== 'unavailable' && (
                    <button
                      type="button"
                      onClick={() => onOpenEvaluation(treatment.name)}
                      className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#14302B] text-[#FBF7F3] text-sm font-medium hover:bg-[#1D433C] nf-btn-depth min-h-[46px]"
                    >
                      Agendar Minha Avaliação
                    </button>
                  )}

                  <a
                    href={directWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#14302B]/20 text-[#14302B] text-sm font-medium hover:bg-[#14302B]/5 transition-colors min-h-[46px]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>Falar pelo WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>

      {/* COMPARAÇÕES ANTES E DEPOIS DA CATEGORIA DO TRATAMENTO */}
      <BeforeAfterSection
        cases={beforeAfterCases}
        lockedCategory={beforeAfterCategory}
        onOpenEvaluation={onOpenEvaluation}
      />
    </div>
  );
}
