import { getMenuItem, tables } from './demo-data';

export type QueueStatus = 'WAITING' | 'NOTIFIED' | 'SEATED' | 'REMOVED';

export type Cart = Record<string, number>;

export type QueueEntry = {
  id: string;
  displayRef: string;
  guestName: string;
  phone: string;
  partySize: number;
  status: QueueStatus;
  etaMinutes: number;
  createdAt: string;
  notifiedAt?: string;
  seatedAt?: string;
  removedAt?: string;
  tableId?: string;
  sessionId: string;
  preOrder: Cart;
  preOrderTotal: number;
  depositPaid: number;
};

export type SharedSession = {
  id: string;
  entryId: string;
  inviteCode: string;
  members: string[];
  cart: Cart;
};

export type DemoState = {
  version: 1;
  nextEntryNumber: number;
  activeGuestEntryId: string | null;
  entries: QueueEntry[];
  sessions: Record<string, SharedSession>;
};

export const STORAGE_KEY = 'barrel-room-demo-state:v1';

export type DemoStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

const initialCreatedAt = '2026-01-20T18:15:00.000Z';

export function createInitialState(): DemoState {
  const sessionOne: SharedSession = {
    id: 'session-101',
    entryId: 'entry-101',
    inviteCode: 'BR-101',
    members: ['Maya', 'Rohan'],
    cart: {
      'kingfisher-premium': 2,
      'paneer-tikka': 1,
    },
  };

  const sessionTwo: SharedSession = {
    id: 'session-102',
    entryId: 'entry-102',
    inviteCode: 'BR-102',
    members: ['Kabir'],
    cart: {},
  };

  return {
    version: 1,
    nextEntryNumber: 103,
    activeGuestEntryId: null,
    entries: [
      {
        id: 'entry-101',
        displayRef: 'BR-101',
        guestName: 'Maya Rao',
        phone: '9000000101',
        partySize: 3,
        status: 'WAITING',
        etaMinutes: 14,
        createdAt: initialCreatedAt,
        sessionId: sessionOne.id,
        preOrder: { ...sessionOne.cart },
        preOrderTotal: calculateCartTotal(sessionOne.cart),
        depositPaid: 614,
      },
      {
        id: 'entry-102',
        displayRef: 'BR-102',
        guestName: 'Kabir Sen',
        phone: '9000000102',
        partySize: 2,
        status: 'NOTIFIED',
        etaMinutes: 2,
        createdAt: '2026-01-20T18:28:00.000Z',
        notifiedAt: '2026-01-20T18:44:00.000Z',
        sessionId: sessionTwo.id,
        preOrder: {},
        preOrderTotal: 0,
        depositPaid: 0,
      },
    ],
    sessions: {
      [sessionOne.id]: sessionOne,
      [sessionTwo.id]: sessionTwo,
    },
  };
}

export function loadState(storage: DemoStorage = window.localStorage): DemoState {
  const raw = storage.getItem(STORAGE_KEY);
  if (!raw) return createInitialState();

  try {
    const parsed = JSON.parse(raw) as DemoState;
    if (parsed.version !== 1 || !Array.isArray(parsed.entries) || typeof parsed.sessions !== 'object') {
      return createInitialState();
    }
    return parsed;
  } catch {
    return createInitialState();
  }
}

export function saveState(state: DemoState, storage: DemoStorage = window.localStorage): DemoState {
  storage.setItem(STORAGE_KEY, JSON.stringify(state));
  return state;
}

export function resetState(storage: DemoStorage = window.localStorage): DemoState {
  const state = createInitialState();
  storage.setItem(STORAGE_KEY, JSON.stringify(state));
  return state;
}

export function clearState(storage: DemoStorage = window.localStorage): void {
  storage.removeItem(STORAGE_KEY);
}

export function calculateCartTotal(cart: Cart): number {
  return Object.entries(cart).reduce((sum, [itemId, quantity]) => {
    const item = getMenuItem(itemId);
    return item ? sum + item.price * quantity : sum;
  }, 0);
}

export function countCartItems(cart: Cart): number {
  return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}

export function updateCartItem(cart: Cart, itemId: string, delta: number): Cart {
  const nextQuantity = Math.max(0, Math.min(99, Math.floor((cart[itemId] || 0) + delta)));
  const next = { ...cart };
  if (nextQuantity === 0) {
    delete next[itemId];
  } else {
    next[itemId] = nextQuantity;
  }
  return next;
}

export function joinQueue(
  state: DemoState,
  input: { guestName: string; phone: string; partySize: number },
  now = new Date(),
): { state: DemoState; entry: QueueEntry } {
  const entryNumber = state.nextEntryNumber;
  const displayRef = `BR-${entryNumber}`;
  const sessionId = `session-${entryNumber}`;
  const entryId = `entry-${entryNumber}`;
  const waitingAhead = state.entries.filter((entry) => entry.status === 'WAITING').length;

  const entry: QueueEntry = {
    id: entryId,
    displayRef,
    guestName: input.guestName.trim() || 'Demo Guest',
    phone: input.phone.trim() || '9000000199',
    partySize: Math.max(1, Math.min(8, Math.floor(input.partySize || 2))),
    status: 'WAITING',
    etaMinutes: 8 + waitingAhead * 6,
    createdAt: now.toISOString(),
    sessionId,
    preOrder: {},
    preOrderTotal: 0,
    depositPaid: 0,
  };

  const session: SharedSession = {
    id: sessionId,
    entryId,
    inviteCode: displayRef,
    members: [entry.guestName.split(' ')[0] || 'Host'],
    cart: {},
  };

  return {
    entry,
    state: {
      ...state,
      nextEntryNumber: entryNumber + 1,
      activeGuestEntryId: entry.id,
      entries: [...state.entries, entry],
      sessions: {
        ...state.sessions,
        [session.id]: session,
      },
    },
  };
}

export function getEntry(state: DemoState, entryId: string): QueueEntry | null {
  return state.entries.find((entry) => entry.id === entryId) || null;
}

export function getSessionForEntry(state: DemoState, entryId: string): SharedSession | null {
  const entry = getEntry(state, entryId);
  return entry ? state.sessions[entry.sessionId] || null : null;
}

export function updateSharedCart(state: DemoState, sessionId: string, itemId: string, delta: number): DemoState {
  const session = state.sessions[sessionId];
  if (!session) return state;

  return {
    ...state,
    sessions: {
      ...state.sessions,
      [sessionId]: {
        ...session,
        cart: updateCartItem(session.cart, itemId, delta),
      },
    },
  };
}

export function joinSharedSession(state: DemoState, inviteCode: string, memberName: string): DemoState {
  const session = Object.values(state.sessions).find((candidate) => candidate.inviteCode === inviteCode);
  if (!session) return state;

  const cleanName = memberName.trim() || 'Guest';
  const members = session.members.includes(cleanName) ? session.members : [...session.members, cleanName];

  return {
    ...state,
    activeGuestEntryId: session.entryId,
    sessions: {
      ...state.sessions,
      [session.id]: {
        ...session,
        members,
      },
    },
  };
}

export function lockPreOrder(state: DemoState, entryId: string): DemoState {
  const entry = getEntry(state, entryId);
  const session = getSessionForEntry(state, entryId);
  if (!entry || !session) return state;

  const total = calculateCartTotal(session.cart);
  const deposit = Math.round(total * 0.75);

  return {
    ...state,
    entries: state.entries.map((candidate) =>
      candidate.id === entryId
        ? {
            ...candidate,
            preOrder: { ...session.cart },
            preOrderTotal: total,
            depositPaid: deposit,
          }
        : candidate,
    ),
  };
}

export function notifyEntry(state: DemoState, entryId: string, now = new Date()): DemoState {
  return {
    ...state,
    entries: state.entries.map((entry) =>
      entry.id === entryId && entry.status === 'WAITING'
        ? { ...entry, status: 'NOTIFIED', etaMinutes: 2, notifiedAt: now.toISOString() }
        : entry,
    ),
  };
}

export function seatEntry(state: DemoState, entryId: string, now = new Date()): DemoState {
  const entry = getEntry(state, entryId);
  if (!entry || entry.status === 'REMOVED') return state;
  const occupied = new Set(state.entries.filter((candidate) => candidate.tableId).map((candidate) => candidate.tableId));
  const table = tables.find((candidate) => candidate.capacity >= entry.partySize && !occupied.has(candidate.id)) || tables[0];

  return {
    ...state,
    entries: state.entries.map((candidate) =>
      candidate.id === entryId
        ? {
            ...candidate,
            status: 'SEATED',
            etaMinutes: 0,
            tableId: table.id,
            seatedAt: now.toISOString(),
          }
        : candidate,
    ),
  };
}

export function removeEntry(state: DemoState, entryId: string, now = new Date()): DemoState {
  return {
    ...state,
    activeGuestEntryId: state.activeGuestEntryId === entryId ? null : state.activeGuestEntryId,
    entries: state.entries.map((entry) =>
      entry.id === entryId
        ? { ...entry, status: 'REMOVED', etaMinutes: 0, removedAt: now.toISOString() }
        : entry,
    ),
  };
}

export function getQueuePosition(state: DemoState, entryId: string): number {
  return state.entries
    .filter((entry) => entry.status === 'WAITING' || entry.status === 'NOTIFIED')
    .findIndex((entry) => entry.id === entryId) + 1;
}

export function getTableLabel(tableId?: string): string {
  if (!tableId) return 'Pending';
  return tables.find((table) => table.id === tableId)?.label || 'Assigned';
}
