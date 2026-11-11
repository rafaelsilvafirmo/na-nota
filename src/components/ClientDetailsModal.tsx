import { useState, type FormEvent } from 'react';
import { History, Pencil, ShoppingBag, Wallet, X } from 'lucide-react';
import { type Client, type ClientUpdate } from '@/lib/clients';
import { centsToDecimalInput, formatCentsAsCurrency, parseDecimalInputToCents } from '@/lib/money';
import { getInputClass } from '@/lib/formStyles';

type ClientDetailsModalProps = {
  client: Client;
  balanceCents: number;
  onClose: () => void;
  onSave: (changes: ClientUpdate) => void;
  onRegisterPurchase: () => void;
  onRegisterPayment: () => void;
  onOpenHistory: () => void;
};

type ClientDraft = { name: string; phone: string; creditLimit: string };

type DraftErrors = Partial<Record<keyof ClientDraft, string>>;

const emptyDraft: ClientDraft = { name: '', phone: '', creditLimit: '' };

function DetailRow({ label, value, valueClassName = 'text-[#24433e]' }: { label: string; value: string; valueClassName?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3.5">
      <dt className="text-sm font-medium text-[#7c908a]">{label}</dt>
      <dd className={`text-sm font-bold ${valueClassName}`}>{value}</dd>
    </div>
  );
}

export function ClientDetailsModal({
  client,
  balanceCents,
  onClose,
  onSave,
  onRegisterPurchase,
  onRegisterPayment,
  onOpenHistory,
}: ClientDetailsModalProps) {
  const [mode, setMode] = useState<'view' | 'edit'>('view');
  const [draft, setDraft] = useState<ClientDraft>(emptyDraft);
  const [errors, setErrors] = useState<DraftErrors>({});

  const availableCreditCents = client.creditLimitCents - balanceCents;
  const hasErrors = Object.values(errors).some(Boolean);

  function startEditing() {
    setDraft({
      name: client.name,
      phone: client.phone ?? '',
      creditLimit: centsToDecimalInput(client.creditLimitCents),
    });
    setErrors({});
    setMode('edit');
  }

  function cancelEditing() {
    setDraft(emptyDraft);
    setErrors({});
    setMode('view');
  }

  function updateDraft(field: keyof ClientDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = draft.name.trim();
    const creditText = draft.creditLimit.trim();
    const creditLimitCents = parseDecimalInputToCents(creditText);
    const nextErrors: DraftErrors = {};

    if (!name) nextErrors.name = 'Informe o nome completo do cliente.';
    if (!creditText) nextErrors.creditLimit = 'Informe o limite de crédito.';
    else if (creditLimitCents === null) nextErrors.creditLimit = 'Informe um valor numérico válido.';
    else if (creditLimitCents < 0) nextErrors.creditLimit = 'O limite de crédito não pode ser negativo.';

    if (Object.keys(nextErrors).length > 0 || creditLimitCents === null) {
      setErrors(nextErrors);
      return;
    }

    onSave({ name, phone: draft.phone.trim() || null, creditLimitCents });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#163b36]/45 p-5 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-labelledby="client-details-title" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#d1874a]">{mode === 'view' ? 'Detalhes do cliente' : 'Edição'}</p>
            <h2 id="client-details-title" className="mt-2 truncate font-display text-2xl font-bold text-[#24433e]">
              {mode === 'view' ? client.name : 'Editar cliente'}
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar" className="rounded-lg p-2 text-[#91a19c] hover:bg-[#f0f5f2]">
            <X size={19} />
          </button>
        </div>

        {mode === 'view' ? (
          <>
            <dl className="mt-7 divide-y divide-[#edf2f0] rounded-xl border border-[#edf2f0]">
              <DetailRow label="Nome" value={client.name} />
              <DetailRow label="Telefone" value={client.phone ?? 'Não informado'} />
              <DetailRow label="Saldo devedor" value={formatCentsAsCurrency(balanceCents)} />
              <DetailRow label="Limite de crédito" value={formatCentsAsCurrency(client.creditLimitCents)} />
              <DetailRow
                label="Crédito disponível"
                value={formatCentsAsCurrency(availableCreditCents)}
                valueClassName={availableCreditCents < 0 ? 'text-[#bd5047]' : 'text-[#2b8065]'}
              />
            </dl>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={onRegisterPurchase}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#d9864e] px-4 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#c97642] active:translate-y-0"
              >
                <ShoppingBag size={16} /> Registrar compra
              </button>
              <button
                type="button"
                onClick={onRegisterPayment}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#2b8065] px-4 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#236b54] active:translate-y-0"
              >
                <Wallet size={16} /> Registrar pagamento
              </button>
              <button
                type="button"
                onClick={onOpenHistory}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#dce7e3] px-4 py-3 text-sm font-bold text-[#58716a] transition-colors hover:bg-[#f5f8f7] sm:col-span-2"
              >
                <History size={16} /> Ver histórico
              </button>
              <button
                type="button"
                onClick={startEditing}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#dce7e3] px-4 py-3 text-sm font-bold text-[#58716a] transition-colors hover:bg-[#f5f8f7] sm:col-span-2"
              >
                <Pencil size={16} /> Editar dados
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="mt-7 space-y-4">
              {hasErrors && (
                <div role="alert" className="rounded-xl bg-[#fbe4e1] px-4 py-3 text-sm font-semibold text-[#9c3d36]">
                  Não foi possível salvar as alterações. Revise o campo destacado.
                </div>
              )}
              <label className="block text-sm font-semibold text-[#48605b]">
                Nome completo
                <input
                  autoFocus
                  value={draft.name}
                  onChange={(event) => updateDraft('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'client-edit-name-error' : undefined}
                  className={getInputClass(Boolean(errors.name))}
                />
                {errors.name && (
                  <span id="client-edit-name-error" className="mt-2 block text-xs font-semibold text-[#bd5047]">
                    {errors.name}
                  </span>
                )}
              </label>
              <label className="block text-sm font-semibold text-[#48605b]">
                Telefone <span className="font-normal text-[#9aa9a4]">(opcional)</span>
                <input
                  value={draft.phone}
                  onChange={(event) => updateDraft('phone', event.target.value)}
                  className={getInputClass(false)}
                  placeholder="(00) 00000-0000"
                />
              </label>
              <label className="block text-sm font-semibold text-[#48605b]">
                Limite de crédito (R$)
                <input
                  inputMode="decimal"
                  value={draft.creditLimit}
                  onChange={(event) => updateDraft('creditLimit', event.target.value)}
                  aria-invalid={Boolean(errors.creditLimit)}
                  aria-describedby={errors.creditLimit ? 'client-edit-credit-error' : undefined}
                  className={getInputClass(Boolean(errors.creditLimit))}
                  placeholder="0,00"
                />
                {errors.creditLimit && (
                  <span id="client-edit-credit-error" className="mt-2 block text-xs font-semibold text-[#bd5047]">
                    {errors.creditLimit}
                  </span>
                )}
              </label>
            </div>

            <div className="mt-7 flex gap-3">
              <button type="button" onClick={cancelEditing} className="flex-1 rounded-xl border border-[#dce7e3] px-4 py-3 text-sm font-bold text-[#58716a] hover:bg-[#f5f8f7]">
                Cancelar
              </button>
              <button type="submit" className="flex-1 rounded-xl bg-[#d9864e] px-4 py-3 text-sm font-bold text-white hover:bg-[#c97642]">
                Salvar alterações
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
