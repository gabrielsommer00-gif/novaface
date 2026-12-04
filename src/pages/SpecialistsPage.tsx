import { ArrowRight } from 'lucide-react';
import { RevealBlock } from '../components/MotionReveal.tsx';
import { TypewriterHeading } from '../components/TypewriterHeading.tsx';
import type { Professional, Treatment } from '../types.ts';

interface SpecialistsPageProps {
  professionals: Professional[];
  treatments: Treatment[];
  onNavigate: (path: string) => void;
  onOpenEvaluation: (procedureName?: string) => void;
}

export function SpecialistsPage({
  professionals,
  treatments,
  onNavigate,
  onOpenEvaluation,
}: SpecialistsPageProps) {
  const activeProfs = professionals.filter((p) => p.is_active);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <RevealBlock>
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#6E565E] font-medium">
              Corpo Clínico e Estético
            </p>
            <TypewriterHeading
              as="h1"
              text="Nossos Especialistas"
              speedMs={30}
              className="mt-2 font-serif text-3xl sm:text-5xl text-[#241A1D] leading-tight"
            />
            <p className="mt-4 text-base text-[#6E565E] leading-relaxed">
              Conheça os profissionais habilitados que conduzem os atendimentos
              e avaliações individuais na unidade NovaFace São Caetano do Sul.
            </p>
          </div>
        </RevealBlock>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {activeProfs.map((prof, idx) => {
            const linkedTreatments = treatments.filter(
              (t) => t.is_active && t.professional_id === prof.id
            );

            const initials = prof.name
              .replace(/^(Dra\.|Dr\.)\s*/i, '')
              .split(' ')
              .filter(Boolean)
              .slice(0, 2)
              .map((n) => n[0])
              .join('');

            return (
              <RevealBlock key={prof.id} delay={idx * 0.08}>
                <article className="h-full flex flex-col justify-between rounded-2xl border border-[#C27E63]/18 bg-white/92 backdrop-blur-xs overflow-hidden nf-depth-card">
                  <div>
                    <div className="aspect-[4/3] bg-gradient-to-br from-[#FDF5F7] via-[#FFF9FB] to-[#FBE3E9] border-b border-[#C27E63]/14 flex items-center justify-center overflow-hidden">
                      {prof.photo_url ? (
                        <img
                          src={prof.photo_url}
                          alt={prof.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center px-6">
                          <div className="mx-auto w-22 h-22 rounded-full border border-[#C27E63]/60 bg-[#241A1D] text-[#FFF9FB] flex items-center justify-center shadow-[0_12px_28px_-10px_rgba(36,26,29,0.4)]">
                            <span className="font-serif text-2xl">
                              {initials}
                            </span>
                          </div>
                          <p className="mt-3 text-xs text-[#6E565E]">
                            Identificação institucional · Fotografia profissional
                            gerenciada pela unidade
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="p-6 space-y-3">
                      <div>
                        <p className="text-xs text-[#6E565E]">
                          {prof.role_title}
                          {prof.registry ? ` · ${prof.registry}` : ''}
                        </p>
                        <TypewriterHeading
                          as="h2"
                          text={prof.name}
                          className="mt-1 font-serif text-2xl text-[#241A1D] leading-snug"
                        />
                      </div>

                      <p className="text-xs uppercase tracking-wider text-[#A6634B] font-medium">
                        {prof.specialty_area}
                      </p>

                      {prof.bio && (
                        <p className="text-sm text-[#6E565E] leading-relaxed">
                          {prof.bio}
                        </p>
                      )}

                      {linkedTreatments.length > 0 && (
                        <div className="pt-3 border-t border-[#C27E63]/14">
                          <p className="text-xs font-medium text-[#241A1D]">
                            Procedimentos vinculados:
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {linkedTreatments.map((t) => (
                              <li key={t.id}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onNavigate(`/tratamentos/${t.slug}`)
                                  }
                                  className="text-xs text-[#6E565E] hover:text-[#241A1D] underline underline-offset-4 text-left"
                                >
                                  {t.name}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenEvaluation(`Avaliação com ${prof.name}`)
                      }
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#241A1D] text-[#FFF9FB] text-xs font-medium hover:bg-[#38282D] nf-btn-depth min-h-[44px]"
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
    </div>
  );
}
