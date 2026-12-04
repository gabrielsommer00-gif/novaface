import { ArrowRight, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BeforeAfterSection } from '../components/BeforeAfterSection.tsx';
import { TreatmentVisual } from '../components/MediaFrame.tsx';
import { RevealBlock } from '../components/MotionReveal.tsx';
import { TypewriterHeading } from '../components/TypewriterHeading.tsx';
import { CATEGORY_SHOWCASE } from '../lib/categoryMedia.ts';
import type {
  BeforeAfterCase,
  Treatment,
  TreatmentCategory,
} from '../types.ts';

interface TreatmentsPageProps {
  treatments: Treatment[];
  beforeAfterCases: BeforeAfterCase[];
  initialCategory?: 'Todas' | TreatmentCategory;
  onNavigate: (path: string) => void;
  onOpenEvaluation: (procedureName?: string) => void;
}

const CATEGORIES: Array<'Todas' | TreatmentCategory> = [
  'Todas',
  'Estética Facial',
  'Estética Corporal',
  'Laser e Tecnologias',
  'Remoção e Cuidados',
  'Odontologia',
];


export function TreatmentsPage({
  treatments,
  beforeAfterCases,
  initialCategory = 'Todas',
  onNavigate,
  onOpenEvaluation,
}: TreatmentsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'Todas' | TreatmentCategory
  >(initialCategory);
  const [query, setQuery] = useState('');

  const activeList = useMemo(
    () => treatments.filter((t) => t.is_active),
    [treatments]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeList.filter((t) => {
      const catMatch =
        selectedCategory === 'Todas' || t.category === selectedCategory;
      const textMatch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.short_description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [activeList, selectedCategory, query]);

  const activeCategoryMeta =
    selectedCategory !== 'Todas'
      ? CATEGORY_SHOWCASE.find((c) => c.category === selectedCategory)
      : null;

  // Prevent indiscriminate image repetition in filtered list
  const usedUrls = new Set<string>();
  const resolvedFiltered = filtered.map((t) => {
    const candidate = t.image_url || null;
    let displayImg: string | null = null;
    if (candidate && !usedUrls.has(candidate)) {
      usedUrls.add(candidate);
      displayImg = candidate;
    }
    return { treatment: t, displayImg };
  });

  return (
    <div>
      <div className="py-12 sm:py-16 border-b border-[#C27E63]/16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <RevealBlock>
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#6E565E] font-medium">
                Catálogo Oficial · Natural Beauty Technology
              </p>
              <TypewriterHeading
                as="h1"
                text="Conheça Nossos Tratamentos"
                speedMs={30}
                className="mt-2 font-serif text-3xl sm:text-5xl text-[#241A1D] leading-tight"
              />
              <p className="mt-4 text-base text-[#6E565E] leading-relaxed">
                Explore os procedimentos organizados por área de cuidado. Cada
                atendimento é precedido de avaliação presencial individualizada
                em São Caetano do Sul.
              </p>
            </div>
          </RevealBlock>

          {activeCategoryMeta && (
            <RevealBlock delay={0.05} className="mt-8">
              <div className="rounded-2xl overflow-hidden border border-[#C27E63]/18 bg-white/92 backdrop-blur-xs nf-depth-card grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="md:col-span-4 aspect-[16/10] md:aspect-auto bg-[#FDF5F7]">
                  <img
                    src={activeCategoryMeta.imageUrl}
                    alt={activeCategoryMeta.category}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-center gap-2">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#A6634B] font-medium">
                    {activeCategoryMeta.index} · {activeCategoryMeta.accentLabel}
                  </p>
                  <TypewriterHeading
                    as="h2"
                    text={activeCategoryMeta.category}
                    className="font-serif text-2xl sm:text-3xl text-[#241A1D]"
                  />
                  <p className="text-sm sm:text-base text-[#6E565E] leading-relaxed">
                    {activeCategoryMeta.description}
                  </p>
                </div>
              </div>
            </RevealBlock>
          )}

          {/* Filtros e Busca */}
          <div className="mt-8 pt-6 border-t border-[#C27E63]/16 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap min-h-[40px] ${
                    selectedCategory === cat
                      ? 'bg-[#241A1D] text-[#FFF9FB] shadow-sm'
                      : 'bg-white/92 border border-[#C27E63]/22 text-[#6E565E] hover:text-[#241A1D] hover:border-[#C27E63]/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#6E565E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar procedimento..."
                aria-label="Buscar procedimento"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white/92 border border-[#C27E63]/25 text-sm text-[#241A1D] placeholder:text-[#6E565E]/60 focus:outline-none focus:ring-2 focus:ring-[#241A1D]"
              />
            </div>
          </div>

          <p className="mt-6 text-xs text-[#6E565E] tabular-nums">
            Exibindo {filtered.length}{' '}
            {filtered.length === 1 ? 'procedimento' : 'procedimentos'}
          </p>

          {filtered.length === 0 ? (
            <div className="mt-8 p-10 rounded-2xl border border-[#C27E63]/18 bg-white/92 backdrop-blur-xs nf-depth-card text-center space-y-3">
              <TypewriterHeading
                as="h2"
                text="Nenhum procedimento encontrado para essa busca."
                className="font-serif text-xl text-[#241A1D]"
              />
              <p className="text-sm text-[#6E565E]">
                Limpe os filtros ou converse com nossa equipe pelo WhatsApp para
                esclarecer dúvidas.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Todas');
                  setQuery('');
                }}
                className="mt-2 inline-flex items-center px-5 py-2.5 rounded-lg bg-[#241A1D] text-[#FFF9FB] text-xs font-medium nf-btn-depth"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {resolvedFiltered.map(({ treatment, displayImg }, idx) => (
                <RevealBlock key={treatment.id} delay={Math.min(idx * 0.04, 0.24)}>
                  <article className="group h-full flex flex-col rounded-2xl border border-[#C27E63]/18 bg-white/94 backdrop-blur-xs overflow-hidden nf-depth-card">
                    <a
                      href={`/tratamentos/${treatment.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/tratamentos/${treatment.slug}`);
                      }}
                      className="block"
                    >
                      <TreatmentVisual
                        title={treatment.name}
                        category={treatment.category}
                        imageUrl={displayImg}
                        imageKind={treatment.image_kind}
                      />
                    </a>

                    <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#6E565E]">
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

                        <h2 className="mt-2 font-serif text-xl text-[#241A1D]">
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
                        </h2>

                        <p className="mt-2 text-sm text-[#6E565E] leading-relaxed">
                          {treatment.short_description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#C27E63]/14 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate(`/tratamentos/${treatment.slug}`)
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#241A1D] hover:underline underline-offset-4"
                        >
                          <span>Detalhes do tratamento</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        {treatment.status !== 'unavailable' && (
                          <button
                            type="button"
                            onClick={() => onOpenEvaluation(treatment.name)}
                            className="text-xs font-medium text-[#6E565E] hover:text-[#241A1D] transition-colors whitespace-nowrap"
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
          )}
        </div>
      </div>

      <BeforeAfterSection
        cases={beforeAfterCases}
        lockedCategory={
          activeCategoryMeta
            ? activeCategoryMeta.defaultBeforeAfterCategory
            : undefined
        }
        onOpenEvaluation={onOpenEvaluation}
      />
    </div>
  );
}
