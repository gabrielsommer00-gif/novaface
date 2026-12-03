import { CheckCircle2, ExternalLink, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { submitEvaluationRequest } from '../lib/api.ts';
import { buildWhatsAppEvaluationUrl } from '../lib/whatsapp.ts';
import type { InstitutionalSettings, Treatment } from '../types.ts';

interface EvaluationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProcedure?: string;
  treatments: Treatment[];
  settings: InstitutionalSettings;
  onNavigatePrivacy: () => void;
}

const PERIOD_OPTIONS = [
  'Manhã',
  'Tarde',
  'Noite',
  'Qualquer período',
];

export function EvaluationModal({
  isOpen,
  onClose,
  initialProcedure = '',
  treatments,
  settings,
  onNavigatePrivacy,
}: EvaluationModalProps) {
  const [clientName, setClientName] = useState('');
  const [procedureName, setProcedureName] = useState(initialProcedure);
  const [preferredPeriod, setPreferredPeriod] = useState('Manhã');
  const [message, setMessage] = useState('');
  const [lgpdConsent, setLgpdConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setProcedureName(
        initialProcedure || 'Avaliação geral / Orientação inicial'
      );
      setSubmittedWaUrl(null);
      setError(null);
    }
  }, [isOpen, initialProcedure]);

  if (!isOpen) return null;

  const activeTreatments = treatments.filter(
    (t) => t.is_active && t.status !== 'unavailable'
  );

  const grouped = activeTreatments.reduce<Record<string, Treatment[]>>(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {}
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (clientName.trim().length < 2) {
      setError('Por favor, informe seu nome para continuarmos.');
      return;
    }
    if (!procedureName.trim()) {
      setError('Selecione o procedimento de interesse.');
      return;
    }
    if (!lgpdConsent) {
      setError('Confirme a ciência sobre o tratamento dos seus dados de contato.');
      return;
    }

    const matchedTreatment = treatments.find((t) => t.name === procedureName);

    setSubmitting(true);
    try {
      await submitEvaluationRequest({
        client_name: clientName.trim(),
        procedure_name: procedureName.trim(),
        treatment_id: matchedTreatment ? matchedTreatment.id : null,
        preferred_period: preferredPeriod,
        message: message.trim(),
        lgpd_consent: lgpdConsent,
      });

      const waUrl = buildWhatsAppEvaluationUrl({
        whatsappDigits: settings.whatsapp_digits,
        clientName: clientName.trim(),
        procedureName: procedureName.trim(),
        preferredPeriod,
        optionalMessage: message.trim(),
      });

      setSubmittedWaUrl(waUrl);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível registrar sua solicitação.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="eval-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#14302B]/55 backdrop-blur-xs p-0 sm:p-4"
    >
      <div className="relative w-full sm:max-w-lg bg-[#FBF7F3] text-[#14302B] rounded-t-2xl sm:rounded-xl border border-[#14302B]/15 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#FBF7F3] border-b border-[#14302B]/10">
          <div>
            <p className="text-xs text-[#596C67]">
              NovaFace — {settings.unit_label}
            </p>
            <h2
              id="eval-modal-title"
              className="text-xl font-serif text-[#14302B]"
            >
              Agendar Minha Avaliação
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de solicitação"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#596C67] hover:text-[#14302B] hover:bg-[#14302B]/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedWaUrl ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-[#C9E8D7]/45 border border-[#14302B]/15">
                <CheckCircle2 className="w-5 h-5 text-[#14302B] shrink-0 mt-0.5" />
                <div className="text-sm leading-relaxed">
                  <p className="font-medium text-[#14302B]">
                    Solicitação registrada com sucesso.
                  </p>
                  <p className="mt-1 text-[#596C67]">
                    Esta etapa não confirma um horário automaticamente. Clique
                    no botão abaixo para enviar sua mensagem organizada ao
                    WhatsApp oficial da unidade e combinar o melhor horário com
                    nossa equipe.
                  </p>
                </div>
              </div>

              <a
                href={submittedWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-md bg-[#25D366] text-[#14302B] font-semibold text-sm hover:brightness-95 transition-all min-h-[48px]"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Continuar no WhatsApp oficial ({settings.whatsapp})</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 text-sm text-[#596C67] hover:text-[#14302B] transition-colors"
              >
                Voltar para a navegação
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-[#596C67] leading-relaxed">
                Preencha seus dados de contato. Ao finalizar, preparamos a
                mensagem para o WhatsApp oficial da unidade sem necessidade de
                cadastro prévio.
              </p>

              {error && (
                <div
                  role="alert"
                  className="p-3.5 rounded-md bg-[#E9D9D3]/60 border border-[#14302B]/20 text-sm text-[#14302B]"
                >
                  {error}
                </div>
              )}

              <div>
                <label
                  htmlFor="eval-name"
                  className="block text-sm font-medium text-[#14302B] mb-1.5"
                >
                  Nome completo
                </label>
                <input
                  id="eval-name"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Como podemos chamar você?"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-[#14302B]/20 text-sm text-[#14302B] placeholder:text-[#596C67]/60 focus:outline-none focus:ring-2 focus:ring-[#14302B]"
                />
              </div>

              <div>
                <label
                  htmlFor="eval-procedure"
                  className="block text-sm font-medium text-[#14302B] mb-1.5"
                >
                  Procedimento de interesse
                </label>
                <select
                  id="eval-procedure"
                  value={procedureName}
                  onChange={(e) => setProcedureName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-[#14302B]/20 text-sm text-[#14302B] focus:outline-none focus:ring-2 focus:ring-[#14302B]"
                >
                  <option value="Avaliação geral / Orientação inicial">
                    Avaliação geral / Orientação inicial
                  </option>
                  {Object.entries(grouped).map(([category, items]) => (
                    <optgroup key={category} label={category}>
                      {items.map((t) => (
                        <option key={t.id} value={t.name}>
                          {t.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-medium text-[#14302B] mb-1.5">
                  Melhor período para contato
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {PERIOD_OPTIONS.map((period) => (
                    <button
                      key={period}
                      type="button"
                      onClick={() => setPreferredPeriod(period)}
                      className={`py-2.5 px-3 rounded-md text-xs font-medium border transition-colors min-h-[40px] ${
                        preferredPeriod === period
                          ? 'bg-[#14302B] text-[#FBF7F3] border-[#14302B]'
                          : 'bg-white text-[#14302B] border-[#14302B]/20 hover:border-[#14302B]/45'
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="eval-message"
                  className="block text-sm font-medium text-[#14302B] mb-1.5"
                >
                  Mensagem opcional
                </label>
                <textarea
                  id="eval-message"
                  rows={3}
                  maxLength={600}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Dúvida inicial ou preferência de dia (não informe dados clínicos ou documentos neste campo)."
                  className="w-full px-3.5 py-2.5 rounded-md bg-white border border-[#14302B]/20 text-sm text-[#14302B] placeholder:text-[#596C67]/60 focus:outline-none focus:ring-2 focus:ring-[#14302B]"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#596C67] leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  checked={lgpdConsent}
                  onChange={(e) => setLgpdConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#14302B]/30 text-[#14302B] focus:ring-[#14302B]"
                />
                <span>
                  Concordo com o envio destes dados de contato para atendimento
                  da minha solicitação de avaliação, conforme o{' '}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigatePrivacy();
                    }}
                    className="underline text-[#14302B] hover:text-[#1D433C]"
                  >
                    aviso de privacidade e LGPD
                  </button>
                  .
                </span>
              </label>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-md bg-[#14302B] text-[#FBF7F3] text-sm font-medium hover:bg-[#1D433C] disabled:opacity-60 transition-colors min-h-[48px]"
                >
                  <ShieldCheck className="w-4 h-4 text-[#C9E8D7]" />
                  <span>
                    {submitting
                      ? 'Preparando atendimento...'
                      : 'Solicitar Avaliação pelo WhatsApp'}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
