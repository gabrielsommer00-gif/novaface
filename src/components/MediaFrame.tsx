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
    'from-[#FBF7F3] via-[#F5EFE8] to-[#C9E8D7]/40',
  'Estética Corporal':
    'from-[#FBF7F3] via-[#E9D9D3]/45 to-[#F5EFE8]',
  'Laser e Tecnologias':
    'from-[#F5EFE8] via-[#FBF7F3] to-[#C9E8D7]/30',
  'Remoção e Cuidados':
    'from-[#FBF7F3] via-[#F5EFE8] to-[#C2A46D]/18',
  Odontologia:
    'from-[#FBF7F3] via-[#C9E8D7]/28 to-[#F5EFE8]',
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
        className={`relative overflow-hidden bg-[#F5EFE8] ${aspectClass}`}
      >
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14302B]/25 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />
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
    'from-[#FBF7F3] via-[#F5EFE8] to-[#C9E8D7]/35';

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${bgGradient} border-b border-[#14302B]/8 flex flex-col justify-between p-6 ${aspectClass}`}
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
          stroke="#C2A46D"
          strokeWidth="0.8"
          strokeOpacity="0.55"
        />
        <circle
          cx="198"
          cy="38"
          r="42"
          stroke="#14302B"
          strokeWidth="0.55"
          strokeOpacity="0.22"
        />
        <path
          d="M28 158C45 128 72 115 95 128C72 146 46 155 28 158Z"
          fill="#C9E8D7"
          fillOpacity="0.45"
          stroke="#14302B"
          strokeOpacity="0.16"
          strokeWidth="0.7"
        />
        <path
          d="M-12 145 C 48 102, 112 148, 186 92"
          stroke="#14302B"
          strokeWidth="0.65"
          strokeOpacity="0.18"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs text-[#596C67]">
        <span className="tracking-wide font-medium">{category}</span>
        <span className="font-script text-lg text-[#C2A46D]">NovaFace</span>
      </div>

      <div className="relative z-10 pt-4 border-t border-[#14302B]/12">
        <p className="font-serif text-xl leading-snug text-[#14302B] line-clamp-2">
          {title}
        </p>
        <p className="mt-1.5 text-xs text-[#596C67]">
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
        className={`bg-[#F5EFE8] border border-[#14302B]/10 flex items-center justify-center p-6 text-center ${aspectClass} ${className}`}
      >
        <div>
          <p className="font-script text-2xl text-[#C2A46D]">NovaFace</p>
          <p className="mt-1 text-sm font-serif text-[#14302B]">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F5EFE8] ${aspectClass} ${className}`}>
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
