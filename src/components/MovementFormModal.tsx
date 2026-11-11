import { useState, type FormEvent } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { type Client } from '@/lib/clients';
import { formatCentsAsCurrency, parseDecimalInputToCents } from '@/lib/money';
import { getInputClass } from '@/lib/formStyles';
import {
  MOVEMENT_DESCRIPTION_MAX_LENGTH,
  getCreditOverrunCents,
  validateMovement,
  type MovementType,
  type NewMovementInput,
} from '@/lib/movements';

type MovementFormModalProps = {
  client: Client;
  type: MovementType;
  balanceCents: number;
  onClose: () => void;
  onConfirm: (input: NewMovementInput) => void;
};

type PendingPurchase = {
  input: NewMovementInput;
  overrunCents: number;
  newBalanceCents: number;
};

type FormErrors = { amount?: string; description?: string };

const copy = {
  purchase: {
    eyebrow: 'Nova compra',
    submit: 'Registrar compra',
    amountLabel: 'Valor da compra (R$)',
  },
  payment: {
    eyebrow: 'Novo pagamento',
    submit: 'Registrar pagamento',
    amountLabel: 'Valor do pagamento (R$)',
  },
};

export function MovementFormModal({ client, type, balanceCents, onClose, onConfirm }: MovementFormModalProps) {
  const [amountText, setAmountText] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [pending, setPending] = useState<PendingPurchase | null>(null);
  const labels = copy[type];
  const availableCreditCents = client.creditLimitCents - balanceCents;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedAmount = amountText.trim();
    const trimmedDescription = description.trim() || null;
    const amountCents = trimmedAmount ? parseDecimalInputToCents(trimmedAmount) : null;
    const nextErrors: FormErrors = {};

    if (!trimmedAmount) {
      nextErrors.amount = 'Informe o valor.';
    } else if (amountCents === null) {
      nextErrors.amount = 'Informe um valor numérico válido.';
    } else {
      const problem = validateMovement({ type, amountCents, description: trimmedDescription, balanceCents });
      if (problem) nextErrors[problem.field] = problem.message;
    }

    if (amountCents === null || Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const input: NewMovementInput = { amountCents, description: trimmedDescription };
    const overrunCents = type === 'purchase' ? getCreditOverrunCents(client, balanceCents, amountCents) : 0;

    if (overrunCents > 0) {
      setPending({ input, overrunCents, newBalanceCents: balanceCents + amountCents });
      return;
    }

    onConfirm(input);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#163b36]/45 p-5 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-labelledby="movement-form-title" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#d1874a]">{labels.eyebrow}</p>
            <h2 id="movement-form-title" className="mt-2 truncate font-display text-2xl font-bold text-[#24433e]">
              {client.name}
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar" className="rounded-lg p-2 text-[#91a19c] hover:bg-[#f0f5f2]">
            <X size={19} />
          </button>
        </div>

        {pending ? (
          <div className="mt-7 space-y-6">
            <div role="alert" className="flex gap-3 rounded-xl bg-[#fff0d9] px-4 py-4 text-sm leading-6 text-[#7a4a17]">
              <AlertTriangle size={20} className="mt-0.5 shrink-0 text-[#b36c24]" />
              <p>
                Esta compra ultrapassará o crédito disponível do cliente em{' '}
                <strong className="font-bold">{formatCentsAsCurrency(pending.overrunCents)}</strong>. O novo saldo devedor será{' '}
                <strong className="font-bold">{formatCentsAsCurrency(pending.newBalanceCents)}</strong>. Deseja registrar a compra mesmo assim?
              </p>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setPending(null)} className="flex-1 rounded-xl border border-[#dce7e3] px-4 py-3 text-sm font-bold text-[#58716a] hover:bg-[#f5f8f7]">
                Voltar
              </button>
              <button type="button" onClick={() => onConfirm(pending.input)} className="flex-1 rounded-xl bg-[#d9864e] px-4 py-3 text-sm font-bold text-white hover:bg-[#c97642]">
                Registrar mesmo assim
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="mt-7 space-y-4">
              <div className="rounded-xl bg-[#f5f8f7] px-4 py-3 text-sm text-[#58716a]">
                {type === 'purchase' ? 'Crédito disponível' : 'Saldo devedor atual'}:{' '}
                <strong className={`font-bold ${type === 'purchase' && availableCreditCents < 0 ? 'text-[#bd5047]' : 'text-[#24433e]'}`}>
                  {formatCentsAsCurrency(type === 'purchase' ? availableCreditCents : balanceCents)}
                </strong>
              </div>
              <label className="block text-sm font-semibold text-[#48605b]">
                {labels.amountLabel}
                <input
                  autoFocus
                  inputMode="decimal"
                  value={amountText}
                  onChange={(event) => {
                    setAmountText(event.target.value);
                    setErrors((current) => ({ ...current, amount: undefined }));
                  }}
                  aria-invalid={Boolean(errors.amount)}
                  aria-describedby={errors.amount ? 'movement-amount-error' : undefined}
                  className={getInputClass(Boolean(errors.amount))}
                  placeholder="0,00"
                />
                {errors.amount && (
                  <span id="movement-amount-error" className="mt-2 block text-xs font-semibold text-[#bd5047]">
                    {errors.amount}
                  </span>
                )}
              </label>
              <label className="block text-sm font-semibold text-[#48605b]">
                Descrição <span className="font-normal text-[#9aa9a4]">(opcional)</span>
                <input
                  value={description}
                  maxLength={MOVEMENT_DESCRIPTION_MAX_LENGTH}
                  onChange={(event) => {
                    setDescription(event.target.value);
                    setErrors((current) => ({ ...current, description: undefined }));
                  }}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'movement-description-error' : undefined}
                  className={getInputClass(Boolean(errors.description))}
                  placeholder={type === 'purchase' ? 'Ex.: Compra de arroz e feijão' : 'Ex.: Pagamento em dinheiro'}
                />
                <span className="mt-2 flex justify-between text-xs font-normal text-[#9aa9a4]">
                  {errors.description ? (
                    <span id="movement-description-error" className="font-semibold text-[#bd5047]">{errors.description}</span>
                  ) : (
                    <span />
                  )}
                  <span>{description.length}/{MOVEMENT_DESCRIPTION_MAX_LENGTH}</span>
                </span>
              </label>
            </div>

            <div className="mt-7 flex gap-3">
              <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-[#dce7e3] px-4 py-3 text-sm font-bold text-[#58716a] hover:bg-[#f5f8f7]">
                Cancelar
              </button>
              <button type="submit" className="flex-1 rounded-xl bg-[#d9864e] px-4 py-3 text-sm font-bold text-white hover:bg-[#c97642]">
                {labels.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
