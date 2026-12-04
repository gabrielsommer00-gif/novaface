import { useState } from 'react';
import type { ImageKind, TreatmentCategory } from '../types.ts';

interface TreatmentVisualProps {
  title: string;
  category: TreatmentCategory | string;
  imageUrl: string | null;
  imageKind?: ImageKind;
  aspectClass?: string;
}

const CATEGORY_GRADIENTS: Record<string, string> = {
  'Estética Facial':
    'from-[#FFF9FB] via-[#FDF5F7] to-[#F7DCE4]/75',
  'Estética Corporal':
    'from-[#FFF9FB] via-[#F5DCE4]/60 to-[#FDF5F7]',
  'Laser e Tecnologias':
    'from-[#FDF5F7] via-[#FFF9FB] to-[#F7DCE4]/55',
  'Remoção e Cuidados':
    'from-[#FFF9FB] via-[#FDF5F7] to-[#C27E63]/16',
  Odontologia:
    'from-[#FFF9FB] via-[#F7DCE4]/50 to-[#FDF5F7]',
};

export function TreatmentVisual({
  title,
  category,
  imageUrl,
  imageKind = 'none',
  aspectClass = 'aspect-[4/3]',
}: TreatmentVisualProps) {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <div
        className={`relative overflow-hidden bg-[#FDF5F7] ${aspectClass}`}
      >
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#241A1D]/25 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />
        <span className="sr-only">
          {imageKind === 'authorized_photo'
            ? 'Fotografia autorizada'
            : 'Imagem ilustrativa'}
        </span>
      </div>
    );
  }

  const bgGradient =
    CATEGORY_GRADIENTS[category] ||
    'from-[#FFF9FB] via-[#FDF5F7] to-[#F7DCE4]/60';

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${bgGradient} border-b border-[#C27E63]/15 flex flex-col justify-between p-6 ${aspectClass}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 240 180"
        className="absolute inset-0 w-full h-full opacity-55 pointer-events-none transition-transform duration-700 group-hover:scale-105"
        fill="none"
      >
        <circle
          cx="198"
          cy="38"
          r="64"
          stroke="#C27E63"
          strokeWidth="0.8"
          strokeOpacity="0.55"
        />
        <circle
          cx="198"
          cy="38"
          r="42"
          stroke="#241A1D"
          strokeWidth="0.55"
          strokeOpacity="0.2"
        />
        <path
          d="M28 158C45 128 72 115 95 128C72 146 46 155 28 158Z"
          fill="#F7DCE4"
          fillOpacity="0.55"
          stroke="#241A1D"
          strokeOpacity="0.16"
          strokeWidth="0.7"
        />
        <path
          d="M-12 145 C 48 102, 112 148, 186 92"
          stroke="#241A1D"
          strokeWidth="0.65"
          strokeOpacity="0.16"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs text-[#6E565E]">
        <span className="tracking-wide font-medium">{category}</span>
        <span className="font-script text-lg text-[#A6634B]">NovaFace</span>
      </div>

      <div className="relative z-10 pt-4 border-t border-[#C27E63]/20">
        <p className="font-serif text-xl leading-snug text-[#241A1D] line-clamp-2">
          {title}
        </p>
        <p className="mt-1.5 text-xs text-[#6E565E]">
          Planejamento individual na unidade
        </p>
      </div>
    </div>
  );
}

interface GalleryPhotoProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
}

export function GalleryPhoto({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
}: GalleryPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`bg-[#FDF5F7] border border-[#C27E63]/20 flex items-center justify-center p-6 text-center ${aspectClass} ${className}`}
      >
        <div>
          <p className="font-script text-2xl text-[#A6634B]">NovaFace</p>
          <p className="mt-1 text-sm font-serif text-[#241A1D]">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#FDF5F7] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
