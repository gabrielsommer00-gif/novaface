import { ArrowRight } from 'lucide-react';
import { RevealBlock } from '../components/MotionReveal.tsx';
import { NovaFaceLogo } from '../components/NovaFaceLogo.tsx';
import { TypewriterHeading } from '../components/TypewriterHeading.tsx';
import type { InstitutionalSettings } from '../types.ts';

interface AboutPageProps {
  settings: InstitutionalSettings;
  onNavigate: (path: string) => void;
  onOpenEvaluation: (procedureName?: string) => void;
}

const INSTITUTIONAL_STATEMENTS = [
  'Harmonia que se vê no espelho, não só na foto.',
  'Não prometemos. Mostramos.',
  'Sua melhor versão, todos os dias.',
  'Cuidado e naturalidade.',
];

export function AboutPage({
  settings,
  onNavigate,
  onOpenEvaluation,
}: AboutPageProps) {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1050px] px-4 sm:px-6 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealBlock className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#6E565E] font-medium">
              Identidade Institucional · Natural Beauty Technology
            </p>
            <TypewriterHeading
              as="h1"
              text="Sobre a NovaFace"
              speedMs={30}
              className="font-serif text-3xl sm:text-5xl text-[#241A1D] leading-tight"
            />
            <p className="text-base sm:text-lg text-[#241A1D]/88 leading-relaxed">
              {settings.about_philosophy}
            </p>
            <p className="text-base text-[#6E565E] leading-relaxed">
              Cada pessoa carrega uma história, expressões e desejos próprios.
              Por isso, nosso compromisso na unidade {settings.unit_label} é
              oferecer uma escuta atenta, orientação transparente e cuidado
              contínuo em estética facial, estética corporal, saúde, bem-estar e
              odontologia estética.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-5">
            <div className="rounded-3xl bg-[#241A1D] text-[#FFF9FB] p-8 sm:p-10 space-y-6 shadow-[0_24px_50px_-18px_rgba(36,26,29,0.42)]">
              <div className="flex justify-center py-2">
                <NovaFaceLogo
                  logoUrl={settings.logo_url}
                  size="hero"
                  variant="light"
                  showWordmark={false}
                />
              </div>
              <div className="pt-4 border-t border-[#FFF9FB]/15 space-y-2 text-center">
                <p className="text-xs uppercase tracking-widest text-[#E8B49E]">
                  Unidade Dedicada
                </p>
                <TypewriterHeading
                  as="h2"
                  text={`${settings.clinic_name} — ${settings.unit_label}`}
                  className="font-serif text-xl text-[#FFF9FB]"
                />
                <p className="text-sm text-[#F7DCE4]/90 leading-relaxed">
                  {settings.address}
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>

        <div className="pt-12 border-t border-[#C27E63]/16">
          <RevealBlock>
            <TypewriterHeading
              as="h2"
              text="Valores que Nos Guiam"
              className="font-serif text-2xl sm:text-3xl text-[#241A1D]"
            />
          </RevealBlock>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {INSTITUTIONAL_STATEMENTS.map((quote, idx) => (
              <RevealBlock key={quote} delay={idx * 0.06}>
                <blockquote className="h-full p-6 sm:p-7 rounded-2xl border border-[#C27E63]/18 bg-white/92 backdrop-blur-xs nf-depth-card space-y-2">
                  <span className="text-xs text-[#A6634B] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <p className="font-serif italic text-xl text-[#241A1D] leading-snug">
                    “{quote}”
                  </p>
                </blockquote>
              </RevealBlock>
            ))}
          </div>
        </div>

        <RevealBlock delay={0.08}>
          <div className="p-8 rounded-2xl bg-[#FDF5F7]/85 backdrop-blur-xs border border-[#C27E63]/18 nf-depth-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <TypewriterHeading
                as="h2"
                text="Conheça nossa equipe e nossos espaços"
                className="font-serif text-2xl text-[#241A1D]"
              />
              <p className="mt-1.5 text-sm text-[#6E565E]">
                Veja os especialistas confirmados da unidade ou solicite uma
                avaliação inicial.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/especialistas')}
                className="px-5 py-2.5 rounded-xl border border-[#C27E63]/30 text-[#241A1D] text-sm font-medium hover:bg-[#241A1D]/5 transition-colors"
              >
                Ver Especialistas
              </button>
              <button
                type="button"
                onClick={() => onOpenEvaluation()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#241A1D] text-[#FFF9FB] text-sm font-medium hover:bg-[#38282D] nf-btn-depth"
              >
                <span>Agendar Avaliação</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </RevealBlock>
      </div>
    </div>
  );
}
