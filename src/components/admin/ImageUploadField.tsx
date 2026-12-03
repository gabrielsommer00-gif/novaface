import { Trash2, Upload } from 'lucide-react';
import { useState, type ChangeEvent } from 'react';
import { uploadAdminImage } from '../../lib/api.ts';

interface ImageUploadFieldProps {
  token: string;
  label: string;
  value: string | null;
  onChange: (url: string | null) => void;
  allowClear?: boolean;
}

export function ImageUploadField({
  token,
  label,
  value,
  onChange,
  allowClear = true,
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Selecione uma imagem JPG, PNG ou WebP.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Tamanho máximo permitido: 5 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) return;
      setUploading(true);
      try {
        const res = await uploadAdminImage(token, dataUrl);
        onChange(res.url);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Falha ao enviar imagem.'
        );
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-[#14302B]">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        {value ? (
          <img
            src={value}
            alt={label}
            referrerPolicy="no-referrer"
            className="w-20 h-16 rounded-md object-cover border border-[#14302B]/15 bg-[#F5EFE8] shrink-0"
          />
        ) : (
          <div className="w-20 h-16 rounded-md border border-dashed border-[#14302B]/25 bg-[#F5EFE8] flex items-center justify-center text-[11px] text-[#596C67] shrink-0">
            Sem foto
          </div>
        )}

        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#14302B]/20 bg-white text-xs font-medium text-[#14302B] hover:bg-[#14302B]/5 cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? 'Enviando...' : 'Enviar arquivo'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFile}
                disabled={uploading}
                className="sr-only"
              />
            </label>

            {allowClear && value && (
              <button
                type="button"
                onClick={() => onChange(null)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs text-[#596C67] hover:text-[#14302B] hover:bg-[#14302B]/5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remover</span>
              </button>
            )}
          </div>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value.trim() || null)}
            placeholder="Ou informe o caminho/URL da imagem"
            className="w-full px-3 py-1.5 rounded-md bg-white border border-[#14302B]/15 text-xs text-[#14302B] focus:outline-none focus:ring-2 focus:ring-[#14302B]"
          />
        </div>
      </div>

      {error && <p className="text-xs text-red-700">{error}</p>}
    </div>
  );
}
