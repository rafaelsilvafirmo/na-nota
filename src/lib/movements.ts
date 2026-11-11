import type { Client } from '@/lib/clients';
import { formatCentsAsCurrency } from '@/lib/money';

export type MovementType = 'purchase' | 'payment';

export type Movement = {
  id: string;
  clientId: string;
  type: MovementType;
  amountCents: number;
  description: string | null;
  date: string;
};

export type NewMovementInput = {
  amountCents: number;
  description: string | null;
};

export type MovementProblem = {
  field: 'amount' | 'description';
  message: string;
};

export const MOVEMENT_DESCRIPTION_MAX_LENGTH = 120;

const movementDateFormatter = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

export function calculateClientBalanceCents(client: Client, movements: readonly Movement[]) {
  return movements.reduce((balance, movement) => {
    if (movement.clientId !== client.id) return balance;
    return movement.type === 'purchase' ? balance + movement.amountCents : balance - movement.amountCents;
  }, client.openingBalanceCents);
}

export function getClientMovements(movements: readonly Movement[], clientId: string) {
  return movements
    .filter((movement) => movement.clientId === clientId)
    .reverse()
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function createMovement(clientId: string, type: MovementType, input: NewMovementInput): Movement {
  return {
    id: crypto.randomUUID(),
    clientId,
    type,
    amountCents: input.amountCents,
    description: input.description,
    date: new Date().toISOString(),
  };
}

export function validateMovement({
  type,
  amountCents,
  description,
  balanceCents,
}: {
  type: MovementType;
  amountCents: number;
  description: string | null;
  balanceCents: number;
}): MovementProblem | null {
  if (!Number.isInteger(amountCents) || amountCents <= 0) {
    return { field: 'amount', message: 'O valor deve ser maior que zero.' };
  }

  if (description !== null && description.length > MOVEMENT_DESCRIPTION_MAX_LENGTH) {
    return { field: 'description', message: `A descrição pode ter no máximo ${MOVEMENT_DESCRIPTION_MAX_LENGTH} caracteres.` };
  }

  if (type === 'payment') {
    if (balanceCents <= 0) {
      return { field: 'amount', message: 'Este cliente não possui saldo devedor para receber pagamentos.' };
    }
    if (amountCents > balanceCents) {
      return {
        field: 'amount',
        message: `O pagamento não pode ser maior que o saldo devedor atual (${formatCentsAsCurrency(balanceCents)}).`,
      };
    }
  }

  return null;
}

export function getCreditOverrunCents(client: Pick<Client, 'creditLimitCents'>, balanceCents: number, amountCents: number) {
  return Math.max(0, balanceCents + amountCents - client.creditLimitCents);
}

export function formatMovementDate(isoDate: string) {
  return movementDateFormatter.format(new Date(isoDate));
}
