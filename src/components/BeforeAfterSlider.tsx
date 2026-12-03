import { MoveHorizontal } from 'lucide-react';
import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';

interface BeforeAfterSliderProps {
  beforeImageUrl: string;
  afterImageUrl: string;
  title: string;
  initialPosition?: number;
}

export function BeforeAfterSlider({
  beforeImageUrl,
  afterImageUrl,
  title,
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(2, Math.min(98, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(2, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(98, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(5);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(95);
    }
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Comparação Antes e Depois: ${title}. Use as setas ou arraste horizontalmente.`}
        aria-valuemin={2}
        aria-valuemax={98}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        style={{ touchAction: 'pan-y' }}
        className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden select-none cursor-ew-resize bg-[#F5EFE8] border border-[#14302B]/15 nf-depth-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14302B] focus-visible:ring-offset-2"
      >
        {/* BASE IMAGE: ANTES */}
        <img
          src={beforeImageUrl}
          alt={`${title} — Antes`}
          referrerPolicy="no-referrer"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />

        {/* OVERLAY IMAGE: DEPOIS (clipped progressively from the divider line rightward) */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          style={{
            clipPath: `inset(0 0 0 ${position}%)`,
          }}
        >
          <img
            src={afterImageUrl}
            alt={`${title} — Depois`}
            referrerPolicy="no-referrer"
            draggable={false}
            className="w-full h-full object-cover pointer-events-none select-none"
          />
        </div>

        {/* SUBTLE TOP & BOTTOM CONTRAST SCRIM FOR TAG LEGIBILITY */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#14302B]/45 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#14302B]/35 to-transparent pointer-events-none" />

        {/* ANTES | DEPOIS IDENTIFIERS */}
        <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 pointer-events-none">
          <span className="inline-block px-3 py-1 rounded-md bg-[#14302B]/80 backdrop-blur-sm text-[#FBF7F3] text-[11px] font-semibold tracking-[0.16em] uppercase border border-[#FBF7F3]/20">
            Antes
          </span>
        </div>

        <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 pointer-events-none">
          <span className="inline-block px-3 py-1 rounded-md bg-[#FBF7F3]/90 backdrop-blur-sm text-[#14302B] text-[11px] font-semibold tracking-[0.16em] uppercase border border-[#14302B]/15">
            Depois
          </span>
        </div>

        {/* VERTICAL SEPARATOR LINE & DRAG HANDLE */}
        <div
          aria-hidden="true"
          style={{ left: `${position}%` }}
          className="absolute inset-y-0 -translate-x-1/2 pointer-events-none flex flex-col items-center justify-center"
        >
          <div className="w-[2px] h-full bg-[#FBF7F3] shadow-[0_0_12px_rgba(20,48,43,0.45)]" />
          <div
            className={`absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FBF7F3] text-[#14302B] border-2 border-[#C2A46D] shadow-[0_8px_20px_rgba(20,48,43,0.28)] flex items-center justify-center transition-transform duration-150 ${
              isDragging ? 'scale-110 bg-[#C9E8D7]' : 'scale-100'
            }`}
          >
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>

        {/* INTERACTION HINT */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 pointer-events-none">
          <span className="inline-block px-3 py-1 rounded-md bg-[#14302B]/65 backdrop-blur-sm text-[#FBF7F3]/95 text-[11px] whitespace-nowrap">
            Arraste para comparar Antes | Depois
          </span>
        </div>
      </div>
    </div>
  );
}
