import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { NovaFaceLogo } from '../../components/NovaFaceLogo.tsx';
import {
  fetchAdminAuthStatus,
  loginAdmin,
  setupAdminPassword,
} from '../../lib/api.ts';

interface AdminAuthViewProps {
  logoUrl: string;
  onAuthenticated: (token: string) => void;
  onBackPublic: () => void;
}

export function AdminAuthView({
  logoUrl,
  onAuthenticated,
  onBackPublic,
}: AdminAuthViewProps) {
  const [loading, setLoading] = useState(true);
  const [requiresSetup, setRequiresSetup] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAdminAuthStatus()
      .then((res) => {
        setRequiresSetup(res.requiresSetup);
      })
      .catch((err) => {
        setError(
          err instanceof Error
            ? err.message
            : 'Não foi possível verificar o estado de autenticação.'
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (requiresSetup) {
      if (password.length < 8) {
        setError('A senha administrativa deve ter no mínimo 8 caracteres.');
        return;
      }
      if (password !== confirmPassword) {
        setError('A confirmação de senha não confere.');
        return;
      }
      setSubmitting(true);
      try {
        const res = await setupAdminPassword(password);
        onAuthenticated(res.token);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao configurar senha.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setSubmitting(true);
    try {
      const res = await loginAdmin(password);
      onAuthenticated(res.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao autenticar.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBE3E9] flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <NovaFaceLogo logoUrl={logoUrl} size="sm" />
          <button
            type="button"
            onClick={onBackPublic}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E565E] hover:text-[#241A1D] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao site</span>
          </button>
        </div>

        <div className="p-7 sm:p-8 rounded-xl bg-white border border-[#C27E63]/20 shadow-xs space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#6E565E]">
              {requiresSetup ? (
                <ShieldCheck className="w-4 h-4 text-[#241A1D]" />
              ) : (
                <Lock className="w-4 h-4 text-[#241A1D]" />
              )}
              <span>NovaFace Gestão</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl text-[#241A1D]">
              {requiresSetup
                ? 'Configurar Acesso Administrativo'
                : 'Acesso Administrativo'}
            </h1>
            <p className="text-sm text-[#6E565E] leading-relaxed">
              {requiresSetup
                ? 'Primeiro acesso detectado. Defina a senha administrativa da unidade para proteger o painel de gestão.'
                : 'Área restrita à equipe autorizada da NovaFace São Caetano do Sul.'}
            </p>
          </div>

          {loading ? (
            <div className="py-8 text-center text-sm text-[#6E565E]">
              Verificando credenciais...
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-md bg-[#F5D6DF]/75 border border-[#C27E63]/35 text-xs text-[#241A1D]"
                >
                  {error}
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-medium text-[#241A1D] mb-1.5"
                >
                  {requiresSetup ? 'Nova senha administrativa' : 'Senha'}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#FDF5F7] border border-[#C27E63]/30 text-sm text-[#241A1D] focus:outline-none focus:ring-2 focus:ring-[#241A1D]"
                />
              </div>

              {requiresSetup && (
                <div>
                  <label
                    htmlFor="admin-password-confirm"
                    className="block text-xs font-medium text-[#241A1D] mb-1.5"
                  >
                    Confirmar senha administrativa
                  </label>
                  <input
                    id="admin-password-confirm"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repita a senha"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#FDF5F7] border border-[#C27E63]/30 text-sm text-[#241A1D] focus:outline-none focus:ring-2 focus:ring-[#241A1D]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-4 rounded-md bg-[#241A1D] text-[#FFF9FB] text-sm font-medium hover:bg-[#38282D] disabled:opacity-60 transition-colors min-h-[44px]"
              >
                {submitting
                  ? 'Validando...'
                  : requiresSetup
                    ? 'Definir Senha e Acessar Painel'
                    : 'Entrar no Painel'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
