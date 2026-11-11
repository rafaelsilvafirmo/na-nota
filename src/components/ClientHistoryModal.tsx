import { CircleDollarSign, ShoppingBag, X } from 'lucide-react';
import { formatCentsAsCurrency } from '@/lib/money';
import { formatMovementDate, type Movement } from '@/lib/movements';

type ClientHistoryModalProps = {
  clientName: string;
  movements: readonly Movement[];
  onClose: () => void;
};

const movementLabels: Record<Movement['type'], string> = {
  purchase: 'Compra',
  payment: 'Pagamento',
};

export function ClientHistoryModal({ clientName, movements, onClose }: ClientHistoryModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#163b36]/45 p-5 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-labelledby="client-history-title" className="flex max-h-[85vh] w-full max-w-md flex-col rounded-2xl bg-white p-6 shadow-2xl md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#d1874a]">Histórico financeiro</p>
            <h2 id="client-history-title" className="mt-2 truncate font-display text-2xl font-bold text-[#24433e]">
              {clientName}
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar" className="rounded-lg p-2 text-[#91a19c] hover:bg-[#f0f5f2]">
            <X size={19} />
          </button>
        </div>

        {movements.length === 0 ? (
          <div className="mt-7 rounded-xl border border-dashed border-[#d5e2dd] px-5 py-10 text-center">
            <p className="text-sm font-bold text-[#38534e]">Nenhuma movimentação registrada</p>
            <p className="mt-2 text-xs leading-5 text-[#8a9a95]">As compras e pagamentos deste cliente aparecerão aqui.</p>
          </div>
        ) : (
          <ul className="mt-7 min-h-0 flex-1 divide-y divide-[#edf2f0] overflow-y-auto rounded-xl border border-[#edf2f0]">
            {movements.map((movement) => {
              const isPurchase = movement.type === 'purchase';
              const Icon = isPurchase ? ShoppingBag : CircleDollarSign;
              return (
                <li key={movement.id} className="flex items-center gap-4 px-4 py-3.5">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${isPurchase ? 'bg-[#fae9db] text-[#bd672f]' : 'bg-[#e3f2eb] text-[#2b8065]'}`}>
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#24433e]">{movementLabels[movement.type]}</p>
                    <p className="mt-0.5 truncate text-xs text-[#7c908a]">{movement.description ?? 'Sem descrição'}</p>
                    <p className="mt-0.5 text-[11px] text-[#9aa9a4]">{formatMovementDate(movement.date)}</p>
                  </div>
                  <p className={`shrink-0 text-sm font-bold ${isPurchase ? 'text-[#a4552a]' : 'text-[#2b8065]'}`}>
                    {isPurchase ? '+' : '-'} {formatCentsAsCurrency(movement.amountCents)}
                  </p>
                </li>
              );
            })}
          </ul>
        )}

        <button type="button" onClick={onClose} className="mt-7 w-full rounded-xl border border-[#dce7e3] px-4 py-3 text-sm font-bold text-[#58716a] hover:bg-[#f5f8f7]">
          Voltar aos detalhes
        </button>
      </div>
    </div>
  );
}
