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
            <p className="text-xs uppercase tracking-[0.2em] text-[#596C67] font-medium">
              Identidade Institucional · Natural Beauty Technology
            </p>
            <TypewriterHeading
              as="h1"
              text="Sobre a NovaFace"
              speedMs={30}
              className="font-serif text-3xl sm:text-5xl text-[#14302B] leading-tight"
            />
            <p className="text-base sm:text-lg text-[#14302B]/85 leading-relaxed">
              {settings.about_philosophy}
            </p>
            <p className="text-base text-[#596C67] leading-relaxed">
              Cada pessoa carrega uma história, expressões e desejos próprios.
              Por isso, nosso compromisso na unidade {settings.unit_label} é
              oferecer uma escuta atenta, orientação transparente e cuidado
              contínuo em estética facial, estética corporal, saúde, bem-estar e
              odontologia estética.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-5">
            <div className="rounded-3xl bg-[#14302B] text-[#FBF7F3] p-8 sm:p-10 space-y-6 shadow-[0_24px_50px_-18px_rgba(20,48,43,0.42)]">
              <div className="flex justify-center py-2">
                <NovaFaceLogo
                  logoUrl={settings.logo_url}
                  size="hero"
                  variant="light"
                  showWordmark={false}
                />
              </div>
              <div className="pt-4 border-t border-[#FBF7F3]/15 space-y-2 text-center">
                <p className="text-xs uppercase tracking-widest text-[#C9E8D7]/80">
                  Unidade Dedicada
                </p>
                <TypewriterHeading
                  as="h2"
                  text={`${settings.clinic_name} — ${settings.unit_label}`}
                  className="font-serif text-xl text-[#FBF7F3]"
                />
                <p className="text-sm text-[#C9E8D7]/90 leading-relaxed">
                  {settings.address}
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>

        <div className="pt-12 border-t border-[#14302B]/10">
          <RevealBlock>
            <TypewriterHeading
              as="h2"
              text="Valores que Nos Guiam"
              className="font-serif text-2xl sm:text-3xl text-[#14302B]"
            />
          </RevealBlock>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {INSTITUTIONAL_STATEMENTS.map((quote, idx) => (
              <RevealBlock key={quote} delay={idx * 0.06}>
                <blockquote className="h-full p-6 sm:p-7 rounded-2xl border border-[#14302B]/12 bg-white/86 backdrop-blur-xs nf-depth-card space-y-2">
                  <span className="text-xs text-[#C2A46D] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <p className="font-serif italic text-xl text-[#14302B] leading-snug">
                    “{quote}”
                  </p>
                </blockquote>
              </RevealBlock>
            ))}
          </div>
        </div>

        <RevealBlock delay={0.08}>
          <div className="p-8 rounded-2xl bg-[#F5EFE8]/45 backdrop-blur-xs border border-[#14302B]/10 nf-depth-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <TypewriterHeading
                as="h2"
                text="Conheça nossa equipe e nossos espaços"
                className="font-serif text-2xl text-[#14302B]"
              />
              <p className="mt-1.5 text-sm text-[#596C67]">
                Veja os especialistas confirmados da unidade ou solicite uma
                avaliação inicial.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/especialistas')}
                className="px-5 py-2.5 rounded-xl border border-[#14302B]/25 text-[#14302B] text-sm font-medium hover:bg-[#14302B]/5 transition-colors"
              >
                Ver Especialistas
              </button>
              <button
                type="button"
                onClick={() => onOpenEvaluation()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14302B] text-[#FBF7F3] text-sm font-medium hover:bg-[#1D433C] nf-btn-depth"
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
