import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GalleryPhoto } from '../components/MediaFrame.tsx';
import { ImageRevealFrame, RevealBlock } from '../components/MotionReveal.tsx';
import { TypewriterHeading } from '../components/TypewriterHeading.tsx';
import type { GalleryItem, InstitutionalSettings } from '../types.ts';

interface SpaceGalleryPageProps {
  gallery: GalleryItem[];
  settings: InstitutionalSettings;
  onOpenEvaluation: (procedureName?: string) => void;
}

function getMediaLabel(
  classification: GalleryItem['media_classification']
): string {
  if (classification === 'fotografia_autorizada') {
    return 'Fotografia autorizada da unidade';
  }
  if (classification === 'ilustrativa') {
    return 'Imagem ilustrativa';
  }
  return 'Referência visual do ambiente';
}

export function SpaceGalleryPage({
  gallery,
  settings,
  onOpenEvaluation,
}: SpaceGalleryPageProps) {
  const activeItems = gallery.filter((g) => g.is_active);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % activeItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + activeItems.length) % activeItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, activeItems.length]);

  const currentItem =
    selectedIndex !== null ? activeItems[selectedIndex] : null;

  const goPrev = () => {
    if (activeItems.length <= 1) return;
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + activeItems.length) % activeItems.length
    );
  };

  const goNext = () => {
    if (activeItems.length <= 1) return;
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % activeItems.length
    );
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <RevealBlock>
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#596C67] font-medium">
              NovaFace — {settings.unit_label}
            </p>
            <TypewriterHeading
              as="h1"
              text="Um espaço pensado para acolher você."
              speedMs={30}
              className="mt-2 font-serif text-3xl sm:text-5xl text-[#14302B] leading-tight"
            />
            <p className="mt-4 text-base text-[#596C67] leading-relaxed">
              Conheça cada ambiente real da nossa unidade no bairro Barcelona, em
              São Caetano do Sul — toque em qualquer fotografia para visualizar
              em tamanho ampliado.
            </p>
          </div>
        </RevealBlock>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeItems.map((item, idx) => (
            <ImageRevealFrame key={item.id} delay={Math.min(idx * 0.06, 0.3)}>
              <figure className="group h-full rounded-2xl border border-[#14302B]/12 bg-white/86 backdrop-blur-xs overflow-hidden flex flex-col justify-between nf-depth-card">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="relative block w-full text-left focus-visible:outline-none"
                  aria-label={`Ampliar imagem: ${item.title}`}
                >
                  <GalleryPhoto
                    src={item.image_url}
                    alt={item.title}
                    aspectClass="aspect-[4/5]"
                  />
                  <span className="absolute top-3 right-3 w-11 h-11 rounded-full bg-[#FBF7F3]/90 backdrop-blur-xs text-[#14302B] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-sm">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <figcaption className="p-6 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#596C67]">
                      {getMediaLabel(item.media_classification)}
                    </p>
                    <TypewriterHeading
                      as="h2"
                      text={item.title}
                      className="mt-1 font-serif text-xl text-[#14302B]"
                    />
                    <p className="mt-2 text-sm text-[#596C67] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="self-start inline-flex items-center min-h-[40px] text-xs font-medium text-[#14302B] hover:underline underline-offset-4"
                  >
                    Visualizar ampliado
                  </button>
                </figcaption>
              </figure>
            </ImageRevealFrame>
          ))}
        </div>

        <RevealBlock delay={0.1}>
          <div className="mt-12 p-8 rounded-2xl bg-[#F5EFE8]/45 backdrop-blur-xs border border-[#14302B]/10 nf-depth-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="max-w-xl">
              <TypewriterHeading
                as="h2"
                text="Quer conhecer a unidade pessoalmente?"
                className="font-serif text-2xl text-[#14302B]"
              />
              <p className="mt-1.5 text-sm text-[#596C67] leading-relaxed">
                {settings.address}. {settings.attendance_info}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenEvaluation()}
              className="px-6 py-3 rounded-xl bg-[#14302B] text-[#FBF7F3] text-sm font-medium hover:bg-[#1D433C] nf-btn-depth whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Agendar Minha Avaliação
            </button>
          </div>
        </RevealBlock>
      </div>

      {/* LIGHTBOX COM NAVEGAÇÃO POR TOQUE E TECLADO */}
      {currentItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          onClick={() => setSelectedIndex(null)}
          onTouchStart={(e) => {
            if (e.touches.length === 1) {
              setTouchStartX(e.touches[0].clientX);
            }
          }}
          onTouchEnd={(e) => {
            if (touchStartX === null || e.changedTouches.length === 0) return;
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            setTouchStartX(null);
            if (Math.abs(deltaX) > 48) {
              if (deltaX < 0) goNext();
              else goPrev();
            }
          }}
          className="fixed inset-0 z-50 bg-[#14302B]/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(null);
            }}
            aria-label="Fechar visualização"
            className="absolute top-3 right-3 sm:top-5 sm:right-5 z-10 w-11 h-11 rounded-full bg-[#FBF7F3]/20 text-[#FBF7F3] hover:bg-[#FBF7F3]/30 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {activeItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Imagem anterior"
                className="hidden sm:flex absolute left-4 lg:left-8 z-10 w-11 h-11 rounded-full bg-[#FBF7F3]/20 text-[#FBF7F3] hover:bg-[#FBF7F3]/30 items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Próxima imagem"
                className="hidden sm:flex absolute right-4 lg:right-8 z-10 w-11 h-11 rounded-full bg-[#FBF7F3]/20 text-[#FBF7F3] hover:bg-[#FBF7F3]/30 items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full bg-[#FBF7F3] rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="max-h-[72vh] overflow-hidden bg-[#14302B]/5 flex items-center justify-center">
              <img
                src={currentItem.image_url}
                alt={currentItem.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
            </div>
            <div className="p-4 sm:p-6 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[#596C67]">
                    {getMediaLabel(currentItem.media_classification)}
                  </p>
                  <TypewriterHeading
                    as="h3"
                    text={currentItem.title}
                    className="font-serif text-lg sm:text-xl text-[#14302B]"
                  />
                  <p className="mt-1 text-xs sm:text-sm text-[#596C67]">
                    {currentItem.caption}
                  </p>
                </div>
                <p className="text-xs text-[#596C67] tabular-nums shrink-0 pt-1">
                  {selectedIndex + 1} / {activeItems.length}
                </p>
              </div>

              {activeItems.length > 1 && (
                <div className="flex sm:hidden items-center justify-between gap-3 pt-2 border-t border-[#14302B]/10">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#14302B]/15 text-xs font-medium text-[#14302B] min-h-[44px]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Anterior</span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#14302B]/15 text-xs font-medium text-[#14302B] min-h-[44px]"
                  >
                    <span>Próxima</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
