interface NovaFaceLogoProps {
  logoUrl: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  variant?: 'default' | 'light';
  showWordmark?: boolean;
}

const OFFICIAL_LOGO_PATH = '/src/assets/images/novaface_logo_oficial.png';

export function NovaFaceLogo({
  logoUrl,
  size = 'md',
  variant = 'default',
  showWordmark = true,
}: NovaFaceLogoProps) {
  const activeLogoUrl =
    logoUrl && !logoUrl.includes('logo-circular-transparente')
      ? logoUrl
      : OFFICIAL_LOGO_PATH;

  const dims =
    size === 'sm'
      ? 'h-11 sm:h-12 aspect-[9/10]'
      : size === 'lg'
        ? 'h-20 sm:h-24 aspect-[9/10]'
        : size === 'hero'
          ? 'h-44 sm:h-52 md:h-60 aspect-[9/10]'
          : 'h-14 aspect-[9/10]';

  const textClass =
    variant === 'light' ? 'text-[#FBF7F3]' : 'text-[#14302B]';

  const surfaceClass =
    variant === 'light'
      ? size === 'hero'
        ? 'rounded-3xl bg-[#FBF7F3]/96 border border-[#C2A46D]/45 px-6 py-5 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.32)]'
        : 'rounded-xl bg-[#FBF7F3]/96 border border-[#C2A46D]/35 p-1.5 shadow-xs'
      : '';

  const emblem = (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 ${surfaceClass} ${
        size === 'hero' ? 'nf-logo-glow' : ''
      }`}
    >
      <span className={`relative block overflow-hidden ${dims}`}>
        <img
          src={activeLogoUrl}
          alt="NovaFace — Estética, Odontologia e Bem-Estar"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain select-none"
        />
        <span
          aria-hidden="true"
          className="nf-logo-sheen-mask pointer-events-none absolute inset-0"
          style={{
            maskImage: `url("${activeLogoUrl}")`,
            WebkitMaskImage: `url("${activeLogoUrl}")`,
          }}
        >
          <span className="nf-logo-sheen-band" />
        </span>
      </span>
    </span>
  );

  if (!showWordmark) {
    return emblem;
  }

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      {emblem}
      <span
        className={`font-serif tracking-tight font-medium whitespace-nowrap shrink-0 ${
          size === 'sm'
            ? 'text-lg'
            : size === 'lg'
              ? 'text-2xl'
              : size === 'hero'
                ? 'text-3xl sm:text-4xl'
                : 'text-xl'
        } ${textClass}`}
      >
        NovaFace
      </span>
    </span>
  );
}
