import { MessageCircle } from 'lucide-react';
import { buildDirectWhatsAppUrl } from '../lib/whatsapp.ts';

interface FloatingWhatsAppProps {
  whatsappDigits: string;
}

export function FloatingWhatsApp({ whatsappDigits }: FloatingWhatsAppProps) {
  const url = buildDirectWhatsAppUrl(whatsappDigits);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp oficial da NovaFace"
      className="group fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#241A1D]/95 backdrop-blur-md text-[#FFF9FB] border border-[#25D366]/55 nf-btn-depth hover:bg-[#38282D] min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
    >
      <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0 transition-transform duration-200 group-hover:scale-110" />
      <span className="hidden sm:inline text-xs font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
