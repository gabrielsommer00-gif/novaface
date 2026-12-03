import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NovaFaceLogo } from './NovaFaceLogo.tsx';

export type PublicRoutePath =
  | '/'
  | '/tratamentos'
  | '/especialistas'
  | '/nosso-espaco'
  | '/sobre'
  | '/contato'
  | '/privacidade';

interface PublicHeaderProps {
  currentPath: string;
  logoUrl: string;
  onNavigate: (path: string) => void;
  onOpenEvaluation: (procedureName?: string) => void;
}

const NAV_ITEMS: Array<{ label: string; path: PublicRoutePath }> = [
  { label: 'Início', path: '/' },
  { label: 'Tratamentos', path: '/tratamentos' },
  { label: 'Especialistas', path: '/especialistas' },
  { label: 'Nosso Espaço', path: '/nosso-espaco' },
  { label: 'Sobre', path: '/sobre' },
  { label: 'Contato', path: '/contato' },
];

export function PublicHeader({
  currentPath,
  logoUrl,
  onNavigate,
  onOpenEvaluation,
}: PublicHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#FBF7F3]/90 backdrop-blur-md border-[#14302B]/12 shadow-[0_8px_30px_-16px_rgba(20,48,43,0.16)]'
          : 'bg-[#FBF7F3]/80 backdrop-blur-sm border-[#14302B]/8'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-[64px] sm:h-[68px] flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14302B] rounded-md shrink-0"
        >
          <NovaFaceLogo logoUrl={logoUrl} size="sm" />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                className={`text-sm whitespace-nowrap shrink-0 transition-all duration-200 pb-0.5 border-b ${
                  isActive
                    ? 'text-[#14302B] font-medium border-[#C2A46D]'
                    : 'text-[#596C67] border-transparent hover:text-[#14302B] hover:border-[#14302B]/30'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenEvaluation()}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium tracking-wide bg-[#14302B] text-[#FBF7F3] rounded-lg hover:bg-[#1D433C] nf-btn-depth whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14302B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF7F3]"
          >
            Agendar Avaliação
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#14302B]/15 bg-white/70 text-[#14302B] hover:bg-[#14302B]/5 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#14302B]/10 bg-[#FBF7F3]/98 backdrop-blur-md px-4 py-5 shadow-lg">
          <nav
            aria-label="Navegação mobile"
            className="flex flex-col divide-y divide-[#14302B]/8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.path === '/'
                  ? currentPath === '/'
                  : currentPath.startsWith(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  className={`py-3.5 text-base transition-colors ${
                    isActive
                      ? 'text-[#14302B] font-medium'
                      : 'text-[#596C67] hover:text-[#14302B]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#14302B]/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEvaluation();
              }}
              className="w-full py-3 px-5 text-sm font-medium bg-[#14302B] text-[#FBF7F3] rounded-lg hover:bg-[#1D433C] nf-btn-depth min-h-[44px]"
            >
              Agendar Minha Avaliação
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
