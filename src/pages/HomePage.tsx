import {
  ArrowRight,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { BeforeAfterSection } from '../components/BeforeAfterSection.tsx';
import { GalleryPhoto, TreatmentVisual } from '../components/MediaFrame.tsx';
import { ImageRevealFrame, RevealBlock } from '../components/MotionReveal.tsx';
import { NovaFaceLogo } from '../components/NovaFaceLogo.tsx';
import { TypewriterHeading } from '../components/TypewriterHeading.tsx';
import { CATEGORY_SHOWCASE } from '../lib/categoryMedia.ts';
import { buildDirectWhatsAppUrl } from '../lib/whatsapp.ts';
import type {
  BeforeAfterCase,
  GalleryItem,
  InstitutionalSettings,
  Professional,
  Treatment,
} from '../types.ts';

interface HomePageProps {
  settings: InstitutionalSettings;
  treatments: Treatment[];
  professionals: Professional[];
  gallery: GalleryItem[];
  beforeAfterCases: BeforeAfterCase[];
  onNavigate: (path: string) => void;
  onOpenEvaluation: (procedureName?: string) => void;
}

const PILLARS = [
  {
    index: '01',
    title: 'Estética Facial',
    description:
      'Harmonização, bioestimuladores, toxina botulínica e cuidados que preservam a expressividade e os traços naturais.',
  },
  {
    index: '02',
    title: 'Estética Corporal',
    description:
      'Protocolos personalizados com foco em contorno, conforto, bem-estar e equilíbrio corporal.',
  },
  {
    index: '03',
    title: 'Laser e Tecnologias',
    description:
      'Recursos tecnológicos selecionados para cuidados da pele com planejamento individualizado.',
  },
  {
    index: '04',
    title: 'Odontologia Estética',
    description:
      'Saúde bucal, alinhamento e estética do sorriso conduzidos por cirurgiões-dentistas habilitados.',
  },
];


export function HomePage({
  settings,
  treatments,
  professionals,
  gallery,
  beforeAfterCases,
  onNavigate,
  onOpenEvaluation,
}: HomePageProps) {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroLayerY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const activeTreatments = treatments.filter((t) => t.is_active);
  const featuredTreatments = activeTreatments
    .filter((t) => t.is_featured)
    .slice(0, 6);
  const fallbackFeatured =
    featuredTreatments.length > 0
      ? featuredTreatments
      : activeTreatments.slice(0, 6);

  const usedCardImages = new Set<string>();
  const resolvedFeatured = fallbackFeatured.map((t) => {
    const preferred = t.image_url || null;
    let uniqueImg: string | null = null;
    if (preferred && !usedCardImages.has(preferred)) {
      usedCardImages.add(preferred);
      uniqueImg = preferred;
    }
    return { treatment: t, displayImageUrl: uniqueImg };
  });

  const spacePreview = gallery.filter((g) => g.is_active).slice(0, 3);
  const directWa = buildDirectWhatsAppUrl(settings.whatsapp_digits);

  // Preserve custom admin hero edits while elevating the legacy default copy
  const heroHeadline =
    settings.hero_title === 'Sua melhor versão começa com cuidado.'
      ? 'Beleza que revela sua essência.'
      : settings.hero_title;

  const heroSubline =
    settings.hero_subtitle ===
    'Estética, saúde e bem-estar em uma experiência que valoriza sua beleza natural e sua individualidade.'
      ? 'Tecnologia, cuidado e naturalidade em experiências pensadas para valorizar você.'
      : settings.hero_subtitle;

  return (
    <div className="bg-transparent">
      {/* HERO CINEMATOGRÁFICO — FUNDO TRANSPARENTE PARA EXIBIR AS FOLHAS BOTÂNICAS */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-[#14302B]/10 bg-transparent"
      >
        {/* Atmospheric soft radial aura (translucent, never blocks leaves) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,232,215,0.28)_0%,rgba(194,164,109,0.1)_48%,transparent_75%)] blur-2xl"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 pt-8 pb-14 sm:pt-10 sm:pb-20">
          {/* APRESENTAÇÃO CENTRALIZADA E DESTACADA DA LOGOMARCA OFICIAL */}
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.9 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center pb-8 sm:pb-12"
          >
            <div className="relative inline-flex items-center justify-center px-7 py-5 sm:px-10 sm:py-7 rounded-3xl bg-white/75 backdrop-blur-sm border border-[#C2A46D]/35 shadow-[0_18px_46px_-18px_rgba(20,48,43,0.18)]">
              <NovaFaceLogo
                logoUrl={settings.logo_url}
                size="hero"
                showWordmark={false}
              />
            </div>

            <div className="mt-4 space-y-1">
              <TypewriterHeading
                as="h2"
                text={settings.clinic_name}
                speedMs={40}
                className="font-serif text-2xl sm:text-3xl tracking-tight text-[#14302B]"
              />
              <p className="text-xs uppercase tracking-[0.24em] text-[#596C67] font-medium">
                Natural Beauty Technology · {settings.unit_label}
              </p>
            </div>
          </motion.div>

          {/* COMPOSIÇÃO PRINCIPAL COM CAMADAS E PROFUNDIDADE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <TypewriterHeading
                as="h1"
                text={heroHeadline}
                speedMs={30}
                startDelayMs={120}
                className="font-serif text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.09] tracking-tight text-[#14302B]"
              />

              <motion.p
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-5 text-base sm:text-lg text-[#596C67] leading-relaxed max-w-xl"
              >
                {heroSubline}
              </motion.p>

              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.42,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('/tratamentos')}
                  className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#14302B] text-[#FBF7F3] text-sm font-medium hover:bg-[#1D433C] nf-btn-depth whitespace-nowrap min-h-[48px]"
                >
                  <span>Conheça nossos tratamentos</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenEvaluation()}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white/85 backdrop-blur-sm border border-[#14302B]/20 text-[#14302B] text-sm font-medium hover:bg-white hover:border-[#14302B]/40 nf-depth-card whitespace-nowrap min-h-[48px]"
                >
                  Agende sua avaliação
                </button>
              </motion.div>

              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="mt-9 pt-6 border-t border-[#14302B]/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#596C67]"
              >
                <span>Estética Facial e Corporal</span>
                <span aria-hidden="true">·</span>
                <span>Laser e Tecnologias</span>
                <span aria-hidden="true">·</span>
                <span>Odontologia Estética</span>
              </motion.div>
            </div>

            <div className="lg:col-span-6 flex items-stretch">
              <div className="relative w-full min-h-[360px] sm:min-h-[440px] lg:min-h-[500px]">
                {/* Camada posterior flutuante para profundidade */}
                <motion.div
                  style={prefersReduced ? undefined : { y: heroLayerY }}
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-3 -right-3 w-[88%] h-[88%] rounded-3xl bg-gradient-to-br from-[#C9E8D7]/45 via-[#E9D9D3]/35 to-[#C2A46D]/20 border border-[#C2A46D]/25"
                />

                {/* Fotografia principal da unidade */}
                <motion.div
                  initial={
                    prefersReduced
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.96, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.25,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative w-full h-full rounded-2xl overflow-hidden border border-[#14302B]/12 bg-[#F5EFE8] nf-depth-card"
                >
                  <img
                    src={settings.hero_image_url}
                    alt="Recepção acolhedora da unidade NovaFace São Caetano do Sul"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[center_35%] lg:h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14302B]/70 via-[#14302B]/15 to-transparent pointer-events-none" />

                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 rounded-xl bg-[#FBF7F3]/88 backdrop-blur-md border border-white/60 px-4 py-3.5 shadow-[0_12px_30px_-10px_rgba(20,48,43,0.28)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-script text-2xl text-[#14302B] leading-none">
                        Cuidado e naturalidade
                      </p>
                      <p className="mt-1 text-xs text-[#596C67]">
                        Bairro Barcelona · {settings.unit_label}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('/nosso-espaco')}
                      className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-medium text-[#14302B] hover:text-[#1D433C] whitespace-nowrap"
                    >
                      <span>Conhecer o espaço</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APRESENTAÇÃO DA EMPRESA & FILOSOFIA */}
      <section className="py-16 sm:py-24 border-b border-[#14302B]/10 bg-[#F5EFE8]/30">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <RevealBlock className="lg:col-span-5 space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#596C67] font-medium">
                Filosofia NovaFace
              </p>
              <TypewriterHeading
                as="h2"
                text="Sua melhor versão começa com cuidado."
                className="font-serif text-3xl sm:text-4xl text-[#14302B] leading-tight"
              />
              <p className="font-script text-2xl sm:text-3xl text-[#C2A46D]">
                Beleza natural. Tecnologia avançada.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.12} className="lg:col-span-7 space-y-8">
              <p className="text-base sm:text-lg text-[#14302B]/85 leading-relaxed">
                {settings.about_philosophy}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-[#14302B]/10">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="p-5 rounded-xl bg-white/82 backdrop-blur-xs border border-[#14302B]/8 nf-depth-card space-y-1.5"
                  >
                    <p className="text-xs font-medium text-[#C2A46D] tabular-nums">
                      {pillar.index}.
                    </p>
                    <TypewriterHeading
                      as="h3"
                      text={pillar.title}
                      className="font-serif text-lg text-[#14302B]"
                    />
                    <p className="text-sm text-[#596C67] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* CATEGORIAS DE SERVIÇOS — EXPERIÊNCIA VISUAL EDITORIAL */}
      <section className="py-16 sm:py-24 border-b border-[#14302B]/10 bg-transparent">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <RevealBlock>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#14302B]/10">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.2em] text-[#596C67] font-medium">
                  Áreas de Cuidado
                </p>
                <TypewriterHeading
                  as="h2"
                  text="Experiências por Categoria"
                  className="mt-2 font-serif text-3xl sm:text-4xl text-[#14302B]"
                />
                <p className="mt-2 text-sm sm:text-base text-[#596C67]">
                  Selecione uma especialidade para explorar os procedimentos
                  disponíveis na unidade São Caetano do Sul.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/tratamentos')}
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#14302B] hover:text-[#1D433C] transition-colors self-start sm:self-auto whitespace-nowrap"
              >
                <span>Ver todos os procedimentos</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-6 gap-6">
            {CATEGORY_SHOWCASE.map((item, idx) => {
              const count = activeTreatments.filter(
                (t) => t.category === item.category
              ).length;
              const colSpanClass =
                idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
              const aspectClass =
                idx < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]';

              return (
                <RevealBlock
                  key={item.category}
                  delay={idx * 0.06}
                  className={colSpanClass}
                >
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        `/tratamentos?categoria=${encodeURIComponent(item.category)}`
                      )
                    }
                    className="group w-full h-full text-left flex flex-col rounded-2xl border border-[#14302B]/12 bg-white/88 backdrop-blur-xs overflow-hidden nf-depth-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14302B]"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#F5EFE8] ${aspectClass}`}
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.category}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#14302B]/65 via-[#14302B]/10 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[#FBF7F3]">
                        <span className="text-xs tracking-[0.16em] uppercase opacity-90">
                          {item.index} · {item.accentLabel}
                        </span>
                        <span className="text-xs tabular-nums opacity-90">
                          {count} {count === 1 ? 'opção' : 'opções'}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <TypewriterHeading
                          as="h3"
                          text={item.category}
                          className="font-serif text-2xl text-[#14302B] group-hover:text-[#1D433C] transition-colors"
                        />
                        <p className="mt-2 text-sm text-[#596C67] leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#14302B]/8 flex items-center justify-between text-xs font-medium text-[#14302B]">
                        <span>Explorar categoria</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </button>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCEDIMENTOS EM DESTAQUE */}
      <section className="py-16 sm:py-24 border-b border-[#14302B]/10 bg-[#F5EFE8]/28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <RevealBlock>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#14302B]/10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#596C67] font-medium">
                  Catálogo Selecionado
                </p>
                <TypewriterHeading
                  as="h2"
                  text="Procedimentos em Destaque"
                  className="mt-2 font-serif text-3xl sm:text-4xl text-[#14302B]"
                />
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/tratamentos')}
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#14302B] hover:text-[#1D433C] transition-colors self-start sm:self-auto whitespace-nowrap"
              >
                <span>Ver catálogo completo</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {resolvedFeatured.map(({ treatment, displayImageUrl }, idx) => (
              <RevealBlock key={treatment.id} delay={idx * 0.05}>
                <article className="group h-full flex flex-col rounded-2xl border border-[#14302B]/12 bg-white/90 backdrop-blur-xs overflow-hidden nf-depth-card">
                  <a
                    href={`/tratamentos/${treatment.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/tratamentos/${treatment.slug}`);
                    }}
                    className="block focus-visible:outline-none"
                  >
                    <TreatmentVisual
                      title={treatment.name}
                      category={treatment.category}
                      imageUrl={displayImageUrl}
                      imageKind={treatment.image_kind}
                    />
                  </a>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#596C67]">
                        <span>{treatment.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {treatment.status === 'available'
                            ? 'Disponível para avaliação'
                            : treatment.status === 'on_request'
                              ? 'Sob consulta de agenda'
                              : 'Temporariamente indisponível'}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-xl text-[#14302B]">
                        <a
                          href={`/tratamentos/${treatment.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/tratamentos/${treatment.slug}`);
                          }}
                          className="hover:underline underline-offset-4"
                        >
                          <TypewriterHeading
                            as="span"
                            text={treatment.name}
                          />
                        </a>
                      </h3>

                      <p className="mt-2 text-sm text-[#596C67] leading-relaxed line-clamp-3">
                        {treatment.short_description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#14302B]/8 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(`/tratamentos/${treatment.slug}`)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14302B] hover:underline underline-offset-4"
                      >
                        <span>Ver detalhes</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      {treatment.status !== 'unavailable' && (
                        <button
                          type="button"
                          onClick={() => onOpenEvaluation(treatment.name)}
                          className="text-xs font-medium text-[#596C67] hover:text-[#14302B] transition-colors"
                        >
                          Solicitar avaliação
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* RECURSO INTERATIVO DE ANTES E DEPOIS */}
      <BeforeAfterSection
        cases={beforeAfterCases}
        onOpenEvaluation={onOpenEvaluation}
      />

      {/* CONHEÇA NOSSO ESPAÇO (FOTOGRAFIAS REAIS DA UNIDADE) */}
      <section className="py-16 sm:py-24 border-b border-[#14302B]/10 bg-transparent">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <RevealBlock>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#14302B]/10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#596C67] font-medium">
                  Unidade {settings.unit_label}
                </p>
                <TypewriterHeading
                  as="h2"
                  text="Conheça Nosso Espaço"
                  className="mt-2 font-serif text-3xl sm:text-4xl text-[#14302B]"
                />
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/nosso-espaco')}
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#14302B] hover:text-[#1D433C] transition-colors whitespace-nowrap"
              >
                <span>Explorar galeria do espaço</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {spacePreview.map((item, idx) => (
              <ImageRevealFrame key={item.id} delay={idx * 0.08}>
                <figure className="group h-full rounded-2xl overflow-hidden border border-[#14302B]/10 bg-white/90 backdrop-blur-xs nf-depth-card">
                  <button
                    type="button"
                    onClick={() => onNavigate('/nosso-espaco')}
                    className="block w-full h-full text-left"
                  >
                    <GalleryPhoto
                      src={item.image_url}
                      alt={item.title}
                      aspectClass="aspect-[4/5]"
                    />
                    <figcaption className="p-6">
                      <TypewriterHeading
                        as="h3"
                        text={item.title}
                        className="font-serif text-xl text-[#14302B]"
                      />
                      <p className="mt-2 text-sm text-[#596C67] leading-relaxed line-clamp-2">
                        {item.caption}
                      </p>
                    </figcaption>
                  </button>
                </figure>
              </ImageRevealFrame>
            ))}
          </div>
        </div>
      </section>

      {/* PROFISSIONAIS */}
      <section className="py-16 sm:py-24 border-b border-[#14302B]/10 bg-[#F5EFE8]/25">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <RevealBlock>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#14302B]/10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#596C67] font-medium">
                  Equipe Habilitada
                </p>
                <TypewriterHeading
                  as="h2"
                  text="Nossos Especialistas"
                  className="mt-2 font-serif text-3xl sm:text-4xl text-[#14302B]"
                />
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/especialistas')}
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#14302B] hover:text-[#1D433C] transition-colors whitespace-nowrap"
              >
                <span>Conhecer toda a equipe</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {professionals.map((prof, idx) => {
              const initials = prof.name
                .replace(/^(Dra\.|Dr\.)\s*/i, '')
                .split(' ')
                .filter(Boolean)
                .slice(0, 2)
                .map((n) => n[0])
                .join('');

              return (
                <RevealBlock key={prof.id} delay={idx * 0.07}>
                  <article className="h-full flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-[#14302B]/12 bg-white/90 backdrop-blur-xs nf-depth-card">
                    <div>
                      <div className="flex items-center gap-4">
                        {prof.photo_url ? (
                          <img
                            src={prof.photo_url}
                            alt={prof.name}
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 rounded-full object-cover border border-[#C2A46D]/50 shrink-0 shadow-sm"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C9E8D7]/60 to-[#E9D9D3]/50 border border-[#C2A46D]/40 flex items-center justify-center shrink-0">
                            <span className="font-serif text-lg text-[#14302B]">
                              {initials}
                            </span>
                          </div>
                        )}

                        <div>
                          <p className="text-xs text-[#596C67]">
                            {prof.role_title}
                            {prof.registry ? ` · ${prof.registry}` : ''}
                          </p>
                          <TypewriterHeading
                            as="h3"
                            text={prof.name}
                            className="mt-0.5 font-serif text-xl text-[#14302B] leading-snug"
                          />
                        </div>
                      </div>

                      <p className="mt-4 text-xs uppercase tracking-wider text-[#C2A46D] font-medium">
                        {prof.specialty_area}
                      </p>

                      {prof.bio && (
                        <p className="mt-2 text-sm text-[#596C67] leading-relaxed">
                          {prof.bio}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#14302B]/8">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenEvaluation(`Avaliação com ${prof.name}`)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14302B] hover:underline underline-offset-4"
                      >
                        <span>Solicitar avaliação</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHAMADA FINAL PARA AVALIAÇÃO E LOCALIZAÇÃO */}
      <section className="py-16 sm:py-24 bg-transparent">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <RevealBlock>
            <div className="relative overflow-hidden rounded-3xl bg-[#14302B] text-[#FBF7F3] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-[0_26px_60px_-20px_rgba(20,48,43,0.45)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(201,232,215,0.16)_0%,transparent_70%)]"
              />

              <div className="relative lg:col-span-7 space-y-5">
                <p className="font-script text-2xl sm:text-3xl text-[#C9E8D7]">
                  Seu cuidado merece atenção especial.
                </p>

                <TypewriterHeading
                  as="h2"
                  text={settings.cta_title}
                  className="font-serif text-3xl sm:text-4xl leading-tight text-[#FBF7F3]"
                />

                <p className="text-sm sm:text-base text-[#C9E8D7]/90 leading-relaxed max-w-xl">
                  {settings.cta_subtitle}
                </p>

                <div className="pt-3 flex flex-col sm:flex-row gap-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenEvaluation()}
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C9E8D7] text-[#14302B] text-sm font-semibold hover:bg-[#d9f0e3] transition-all min-h-[48px] shadow-md"
                  >
                    <span>Agendar Minha Avaliação</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  <a
                    href={directWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#FBF7F3]/25 text-[#FBF7F3] text-sm font-medium hover:bg-[#FBF7F3]/10 transition-colors min-h-[48px]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>Conversar no WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="relative lg:col-span-5 rounded-2xl bg-[#1D433C]/85 backdrop-blur-sm border border-[#FBF7F3]/15 p-6 sm:p-7 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#C9E8D7]/80">
                    Endereço da Unidade
                  </p>
                  <p className="mt-1.5 text-sm text-[#FBF7F3] leading-relaxed">
                    {settings.address}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#FBF7F3]/12">
                  <p className="text-xs uppercase tracking-widest text-[#C9E8D7]/80">
                    Atendimento
                  </p>
                  <p className="mt-1.5 text-sm text-[#FBF7F3]/90 leading-relaxed">
                    {settings.attendance_info}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#FBF7F3]/12 flex flex-wrap gap-4">
                  <a
                    href={settings.maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#C9E8D7] hover:underline underline-offset-4"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Abrir no Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <a
                    href={settings.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#C9E8D7] hover:underline underline-offset-4"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>{settings.instagram}</span>
                  </a>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
