import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Bell,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  UsersRound,
  X,
} from 'lucide-react';
import { ClientDetailsModal } from '@/components/ClientDetailsModal';
import { type Client, type ClientStatus, type ClientUpdate } from '@/lib/clients';
import { formatCentsAsCurrency } from '@/lib/money';
import { getInputClass } from '@/lib/formStyles';
import { calculateClientBalanceCents, createMovement, getClientMovements, validateMovement, type Movement, type MovementType, type NewMovementInput } from '@/lib/movements';
import { ClientHistoryModal } from '@/components/ClientHistoryModal';
import { MovementFormModal } from '@/components/MovementFormModal';

type NewClientInput = Pick<Client, 'name' | 'phone'>;

const initialClients: Client[] = [
  { id: 'c0001', name: 'Mariana Souza', phone: '(11) 98842-1032', openingBalanceCents: 124000, creditLimitCents: 0, status: 'Atenção' },
  { id: 'c0002', name: 'João Oliveira', phone: '(11) 99710-4521', openingBalanceCents: 85650, creditLimitCents: 0, status: 'Em dia' },
  { id: 'c0003', name: 'Carla Lima', phone: '(11) 98231-7094', openingBalanceCents: 42000, creditLimitCents: 0, status: 'Em dia' },
  { id: 'c0004', name: 'Rafael Nunes', phone: '(11) 99102-8833', openingBalanceCents: 218075, creditLimitCents: 0, status: 'Atrasado' },
  { id: 'c0005', name: 'Ana Santos', phone: '(11) 97641-2340', openingBalanceCents: 31500, creditLimitCents: 0, status: 'Em dia' },
];

const avatarTones = [
  'bg-[#dbe9e5] text-[#176052]',
  'bg-[#f8e4d4] text-[#a5562b]',
  'bg-[#eee6d5] text-[#7a6332]',
  'bg-[#f6dedb] text-[#ad3d39]',
  'bg-[#dbe3f3] text-[#315785]',
];

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.charAt(0) ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : parts[0]?.charAt(1) ?? '';
  return `${first}${last}`.toUpperCase();
}

function getAvatarTone(id: string) {
  const seed = [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return avatarTones[seed % avatarTones.length];
}

function createClient(input: NewClientInput): Client {
  return { id: `c-${crypto.randomUUID()}`, ...input, openingBalanceCents: 0, creditLimitCents: 0, status: 'Em dia' };
}

const navigation = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Clientes', icon: UsersRound },
  { label: 'Movimentações', icon: ClipboardList },
  { label: 'Relatórios', icon: CreditCard },
];

function App() {
  const [activePage, setActivePage] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [movements, setMovements] = useState<Movement[]>([]);
  const [clientDialog, setClientDialog] = useState<'purchase' | 'payment' | 'history' | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const selectedClient = clients.find((client) => client.id === selectedClientId) ?? null;

  useEffect(() => {
    if (!successMessage) return;
    const timeout = window.setTimeout(() => setSuccessMessage(null), 4000);
    return () => window.clearTimeout(timeout);
  }, [successMessage]);

  function handleSaveClient(input: NewClientInput) {
    const client = createClient(input);
    setClients((current) => [client, ...current]);
    setIsModalOpen(false);
    setSuccessMessage('Cliente cadastrado com sucesso.');
  }

  function handleUpdateClient(id: string, changes: ClientUpdate) {
    setClients((current) => current.map((client) => (client.id === id ? { ...client, ...changes } : client)));
    setSelectedClientId(null);
    setSuccessMessage('Dados do cliente atualizados com sucesso.');
  }

  function handleRegisterMovement(type: MovementType, input: NewMovementInput) {
    if (!selectedClient) return;
    const balanceCents = calculateClientBalanceCents(selectedClient, movements);
    if (validateMovement({ type, ...input, balanceCents })) return;
    const movement = createMovement(selectedClient.id, type, input);
    setMovements((current) => [...current, movement]);
    setClientDialog(null);
    setSuccessMessage(type === 'purchase' ? 'Compra registrada com sucesso.' : 'Pagamento registrado com sucesso.');
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] text-[#253b39]">
      {isSidebarOpen && (
        <button
          aria-label="Fechar menu"
          className="fixed inset-0 z-20 bg-[#163b36]/40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-30 flex w-[272px] flex-col bg-[#123c36] px-5 py-7 text-white transition-transform duration-300 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-12 flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e1a15c] text-[#123c36] shadow-lg shadow-[#0b2723]/25">
              <ShoppingBag size={21} strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-display text-xl font-bold leading-none tracking-[-0.03em]">Na Nota</p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#a9c5bd]">Gestão simples</p>
            </div>
          </div>
          <button aria-label="Fechar menu" className="rounded-lg p-1 text-[#a9c5bd] hover:bg-white/10 lg:hidden" onClick={() => setIsSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#7fa49b]">Menu principal</div>
        <nav className="space-y-2">
          {navigation.map(({ label, icon: Icon }) => {
            const isActive = activePage === label;
            return (
              <button
                key={label}
                onClick={() => { setActivePage(label); setIsSidebarOpen(false); }}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all ${isActive ? 'bg-[#e1a15c] text-[#123c36] shadow-md shadow-[#0b2723]/15' : 'text-[#bed1cc] hover:bg-white/10 hover:text-white'}`}
              >
                <Icon size={19} strokeWidth={isActive ? 2.4 : 1.8} />
                {label}
                {label === 'Movimentações' && <span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] ${isActive ? 'bg-[#123c36]/10' : 'bg-[#2d5c54] text-[#c8ddd7]'}`}>12</span>}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.06] p-4">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e1a15c] text-sm font-bold text-[#123c36]">AS</div>
            <button aria-label="Configurações" className="text-[#a9c5bd] transition-colors hover:text-white"><Settings size={17} /></button>
          </div>
          <p className="text-sm font-semibold">Ana Souza</p>
          <p className="mt-1 text-xs text-[#9cbab2]">Mercadinho da Ana</p>
        </div>
      </aside>

      <main className="min-h-screen lg:pl-[272px]">
        <header className="flex items-center justify-between border-b border-[#e5ece9] bg-[#f8faf9]/95 px-5 py-5 backdrop-blur md:px-10 lg:px-12">
          <div className="flex items-center gap-3">
            <button aria-label="Abrir menu" className="rounded-xl p-2 text-[#36534e] hover:bg-[#eaf1ee] lg:hidden" onClick={() => setIsSidebarOpen(true)}>
              <Menu size={22} />
            </button>
            <div className="hidden items-center gap-2 text-sm text-[#82948f] md:flex"><span>Início</span><span>/</span><span className="font-semibold text-[#35524d]">Dashboard</span></div>
            <p className="font-display text-xl font-bold text-[#24433e] md:hidden">Dashboard</p>
          </div>
          <div className="flex items-center gap-3 md:gap-5">
            <button aria-label="Buscar" className="rounded-xl p-2 text-[#718681] transition-colors hover:bg-[#eaf1ee] hover:text-[#24433e]"><Search size={19} /></button>
            <button aria-label="Notificações" className="relative rounded-xl p-2 text-[#718681] transition-colors hover:bg-[#eaf1ee] hover:text-[#24433e]"><Bell size={19} /><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-[#f8faf9] bg-[#d86f61]" /></button>
            <div className="hidden h-8 w-px bg-[#e0e9e5] sm:block" />
            <button className="flex items-center gap-2 text-sm font-semibold text-[#35524d]"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d8e6df] text-xs font-bold text-[#216052]">AS</span><span className="hidden sm:inline">Ana Souza</span><ChevronDown size={15} className="hidden sm:block text-[#83958f]" /></button>
          </div>
        </header>

        <div className="px-5 pb-12 pt-8 md:px-10 md:pt-10 lg:px-12">
          <section className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-sm font-semibold text-[#d1874a]">Segunda-feira, 12 de agosto de 2024</p>
              <h1 className="font-display text-[2.15rem] font-bold leading-tight tracking-[-0.04em] text-[#1f3e39] md:text-[2.7rem]">Olá, Ana<span className="text-[#2b8065]">!</span></h1>
              <p className="mt-2 text-sm leading-6 text-[#7b8f89]">Aqui está um resumo do seu negócio hoje.</p>
            </div>
            <button onClick={() => setIsModalOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#d9864e] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#d9864e]/20 transition-all hover:-translate-y-0.5 hover:bg-[#c97642] active:translate-y-0">
              <Plus size={18} strokeWidth={2.5} /> Novo cliente
            </button>
          </section>

          <section className="mb-9 grid gap-4 md:grid-cols-3">
            <MetricCard label="Total a receber" value="R$ 12.480,75" detail="8,4% vs. mês anterior" icon={CircleDollarSign} accent="green" trend="up" />
            <MetricCard label="Clientes cadastrados" value="48" detail="6 novos este mês" icon={UsersRound} accent="orange" trend="up" />
            <MetricCard label="Movimentações do mês" value="126" detail="12 aguardando registro" icon={ClipboardList} accent="blue" trend="neutral" />
          </section>

          <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
            <div className="rounded-2xl border border-[#e5ece9] bg-white shadow-[0_8px_30px_rgba(30,69,61,0.04)]">
              <div className="flex flex-col gap-4 border-b border-[#edf2f0] px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-7">
                <div><h2 className="font-display text-lg font-bold text-[#274640]">Clientes recentes</h2><p className="mt-1 text-xs text-[#8a9a95]">Acompanhe os últimos saldos cadastrados</p></div>
                <button className="self-start text-xs font-bold text-[#c8733e] transition-colors hover:text-[#a8582d] sm:self-auto">Ver todos <span className="ml-1">→</span></button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] text-left">
                  <thead><tr className="border-b border-[#edf2f0] text-[10px] font-bold uppercase tracking-[0.12em] text-[#9aa9a4]"><th className="px-5 py-4 font-bold md:px-7">Cliente</th><th className="px-4 py-4 font-bold">Saldo devedor</th><th className="px-4 py-4 font-bold">Situação</th><th className="px-5 py-4 md:px-7" /></tr></thead>
                  <tbody>{clients.map((client) => <ClientRow key={client.id} client={client} balanceCents={calculateClientBalanceCents(client, movements)} onOpenDetails={setSelectedClientId} />)}</tbody>
                </table>
              </div>
            </div>

            <div className="space-y-6">
              <aside className="relative overflow-hidden rounded-2xl bg-[#eaf3ef] p-6">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border-[18px] border-[#d4e7df]" />
                <div className="relative"><div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#c97942] shadow-sm"><CircleDollarSign size={22} /></div><p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#67857d]">Resumo rápido</p><h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-[#21473f]">Seu caixa está saudável.</h3><p className="mt-3 text-sm leading-6 text-[#648079]">Você recebeu <strong className="font-bold text-[#2d6659]">R$ 3.240,00</strong> em pagamentos nos últimos 7 dias.</p><div className="mt-6 h-2 overflow-hidden rounded-full bg-[#cfe3da]"><div className="h-full w-[72%] rounded-full bg-[#d1874a]" /></div><div className="mt-2 flex justify-between text-[11px] font-semibold text-[#75928a]"><span>Meta mensal</span><span>72%</span></div></div>
              </aside>
              <OverdueBalanceChart />
            </div>
          </section>
        </div>
      </main>

      {successMessage && (
        <div role="status" className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-[#bfe0d3] bg-white px-5 py-4 text-sm font-semibold text-[#216052] shadow-xl">
          <CheckCircle2 size={19} className="text-[#2b8065]" />
          {successMessage}
        </div>
      )}

      {isModalOpen && <NewClientModal onClose={() => setIsModalOpen(false)} onSave={handleSaveClient} />}

      {selectedClient && clientDialog === null && (
        <ClientDetailsModal
          client={selectedClient}
          balanceCents={calculateClientBalanceCents(selectedClient, movements)}
          onClose={() => setSelectedClientId(null)}
          onSave={(changes) => handleUpdateClient(selectedClient.id, changes)}
          onRegisterPurchase={() => setClientDialog('purchase')}
          onRegisterPayment={() => setClientDialog('payment')}
          onOpenHistory={() => setClientDialog('history')}
        />
      )}

      {selectedClient && (clientDialog === 'purchase' || clientDialog === 'payment') && (
        <MovementFormModal
          client={selectedClient}
          type={clientDialog}
          balanceCents={calculateClientBalanceCents(selectedClient, movements)}
          onClose={() => setClientDialog(null)}
          onConfirm={(input) => handleRegisterMovement(clientDialog, input)}
        />
      )}

      {selectedClient && clientDialog === 'history' && (
        <ClientHistoryModal
          clientName={selectedClient.name}
          movements={getClientMovements(movements, selectedClient.id)}
          onClose={() => setClientDialog(null)}
        />
      )}
    </div>
  );
}

function MetricCard({ label, value, detail, icon: Icon, accent, trend }: { label: string; value: string; detail: string; icon: typeof CircleDollarSign; accent: 'green' | 'orange' | 'blue'; trend: 'up' | 'neutral' }) {
  const colors = { green: 'bg-[#e0f0e9] text-[#23705d]', orange: 'bg-[#fae9db] text-[#bd672f]', blue: 'bg-[#e4ebf6] text-[#4870a0]' };
  return <div className="rounded-2xl border border-[#e5ece9] bg-white p-5 shadow-[0_8px_30px_rgba(30,69,61,0.04)] transition-transform hover:-translate-y-1 md:p-6"><div className="mb-5 flex items-start justify-between"><div className={`flex h-11 w-11 items-center justify-center rounded-xl ${colors[accent]}`}><Icon size={21} /></div><MoreHorizontal size={19} className="text-[#b0bfbb]" /></div><p className="text-sm font-medium text-[#7c908a]">{label}</p><p className="mt-1 font-display text-[1.75rem] font-bold tracking-[-0.04em] text-[#24433e]">{value}</p><div className="mt-3 flex items-center gap-2 text-xs"><span className={`flex items-center gap-1 font-bold ${trend === 'up' ? 'text-[#32836d]' : 'text-[#80928d]'}`}>{trend === 'up' && <ArrowUpRight size={14} />}{detail.split(' ')[0]}</span><span className="text-[#9aa9a4]">{detail.substring(detail.indexOf(' '))}</span></div></div>;
}

function ClientRow({ client, balanceCents, onOpenDetails }: { client: Client; balanceCents: number; onOpenDetails: (id: string) => void }) {
  const statusStyles: Record<ClientStatus, string> = { 'Em dia': 'bg-[#e3f2eb] text-[#2b8065]', 'Atenção': 'bg-[#fff0d9] text-[#b36c24]', 'Atrasado': 'bg-[#fbe4e1] text-[#bd5047]' };
  return <tr className="border-b border-[#f0f4f2] last:border-0 transition-colors hover:bg-[#fbfcfb]"><td className="px-5 py-4 md:px-7"><div className="flex items-center gap-3"><div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${getAvatarTone(client.id)}`}>{getInitials(client.name)}</div><div><p className="text-sm font-bold text-[#38534e]">{client.name}</p><p className="mt-0.5 text-[11px] text-[#98a6a2]">{client.phone ?? 'Telefone não informado'}</p></div></div></td><td className="px-4 py-4 text-sm font-bold text-[#3b5550]">{formatCentsAsCurrency(balanceCents)}</td><td className="px-4 py-4"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${statusStyles[client.status]}`}>{client.status}</span></td><td className="px-5 py-4 text-right md:px-7"><button onClick={() => onOpenDetails(client.id)} aria-label={`Ver detalhes de ${client.name}`} className="rounded-lg p-1.5 text-[#a2b1ad] hover:bg-[#edf4f1] hover:text-[#49645e]"><MoreHorizontal size={18} /></button></td></tr>;
}

function OverdueBalanceChart() {
  const values = [42, 58, 35, 76, 92, 68];
  const months = ['Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out'];

  return <section className="rounded-2xl border border-[#f0e2df] bg-white p-6 shadow-[0_8px_30px_rgba(30,69,61,0.04)]"><div className="flex items-start justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b55e55]">Acompanhar</p><h2 className="mt-2 font-display text-lg font-bold text-[#274640]">Saldo em atraso</h2></div><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fbe8e5] text-[#c65a50]"><ArrowUpRight size={17} /></div></div><div className="mt-4 flex items-baseline gap-2"><span className="font-display text-2xl font-bold tracking-[-0.04em] text-[#24433e]">R$ 3.420,75</span><span className="text-[11px] font-bold text-[#c65a50]">+12,5%</span></div><div className="mt-6 flex h-28 items-end gap-2 border-b border-[#f0e7e4] pb-0">{values.map((value, index) => <div key={months[index]} className="group flex h-full flex-1 flex-col justify-end"><div className={`relative w-full rounded-t-md transition-all group-hover:opacity-80 ${index === values.length - 1 ? 'bg-[#d86f61]' : 'bg-[#f0c6c0]'}`} style={{ height: `${value}%` }}><span className="absolute -top-5 left-1/2 hidden -translate-x-1/2 text-[9px] font-bold text-[#bd5047] group-hover:block">{value}%</span></div></div>)}</div><div className="mt-2 flex justify-between text-[10px] font-semibold text-[#9aa9a4]">{months.map((month) => <span key={month}>{month}</span>)}</div><p className="mt-4 text-xs leading-5 text-[#879691]">O valor aumentou neste mês. Consulte os clientes atrasados para acompanhar as cobranças.</p></section>;
}

function NewClientModal({ onClose, onSave }: { onClose: () => void; onSave: (input: NewClientInput) => void }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setNameError('Informe o nome completo do cliente.');
      return;
    }
    onSave({ name: trimmedName, phone: phone.trim() || null });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#163b36]/45 p-5 backdrop-blur-sm">
      <form onSubmit={handleSubmit} noValidate className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl md:p-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#d1874a]">Novo cadastro</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#24433e]">Adicionar cliente</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar" className="rounded-lg p-2 text-[#91a19c] hover:bg-[#f0f5f2]">
            <X size={19} />
          </button>
        </div>

        <div className="mt-7 space-y-4">
          {nameError && (
            <div role="alert" className="rounded-xl bg-[#fbe4e1] px-4 py-3 text-sm font-semibold text-[#9c3d36]">
              Não foi possível cadastrar o cliente. Revise o campo destacado.
            </div>
          )}
          <label className="block text-sm font-semibold text-[#48605b]">
            Nome completo
            <input
              autoFocus
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (nameError) setNameError(null);
              }}
              aria-invalid={nameError !== null}
              aria-describedby={nameError ? 'client-name-error' : undefined}
              className={getInputClass(nameError !== null)}
              placeholder="Ex.: João da Silva"
            />
            {nameError && (
              <span id="client-name-error" className="mt-2 block text-xs font-semibold text-[#bd5047]">
                {nameError}
              </span>
            )}
          </label>
          <label className="block text-sm font-semibold text-[#48605b]">
            Telefone <span className="font-normal text-[#9aa9a4]">(opcional)</span>
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className={getInputClass(false)}
              placeholder="(00) 00000-0000"
            />
          </label>
        </div>

        <div className="mt-7 flex gap-3">
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-[#dce7e3] px-4 py-3 text-sm font-bold text-[#58716a] hover:bg-[#f5f8f7]">
            Cancelar
          </button>
          <button type="submit" className="flex-1 rounded-xl bg-[#d9864e] px-4 py-3 text-sm font-bold text-white hover:bg-[#c97642]">
            Salvar cliente
          </button>
        </div>
      </form>
    </div>
  );
}

export default App;
