export type ClientStatus = 'Em dia' | 'Atenção' | 'Atrasado';

export type Client = {
  id: string;
  name: string;
  phone: string | null;
  openingBalanceCents: number;
  creditLimitCents: number;
  status: ClientStatus;
};

export type ClientUpdate = Pick<Client, 'name' | 'phone' | 'creditLimitCents'>;
