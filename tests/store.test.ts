import { describe, expect, it } from 'vitest';
import {
  type DemoStorage,
  calculateCartTotal,
  countCartItems,
  createInitialState,
  getEntry,
  getSessionForEntry,
  joinQueue,
  joinSharedSession,
  lockPreOrder,
  notifyEntry,
  resetState,
  seatEntry,
  updateSharedCart,
} from '../src/store';

class MemoryStorage implements DemoStorage {
  private values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) || null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

describe('demo store', () => {
  it('creates a deterministic queue entry when a guest joins', () => {
    const base = createInitialState();
    const result = joinQueue(
      base,
      { guestName: 'Aarav Mehta', phone: '9000000199', partySize: 4 },
      new Date('2026-01-20T19:00:00.000Z'),
    );

    expect(result.entry.id).toBe('entry-103');
    expect(result.entry.displayRef).toBe('BR-103');
    expect(result.entry.status).toBe('WAITING');
    expect(result.state.activeGuestEntryId).toBe('entry-103');
    expect(getSessionForEntry(result.state, result.entry.id)?.members).toEqual(['Aarav']);
  });

  it('calculates shared cart totals and item counts', () => {
    const total = calculateCartTotal({
      'kingfisher-premium': 2,
      'paneer-tikka': 1,
    });

    expect(total).toBe(902);
    expect(countCartItems({ a: 2, b: 3 })).toBe(5);
  });

  it('updates the shared cart and locks a mock deposit-backed pre-order', () => {
    const base = createInitialState();
    const session = getSessionForEntry(base, 'entry-102');
    expect(session).not.toBeNull();

    const withCart = updateSharedCart(base, session!.id, 'craft-ipa', 2);
    const locked = lockPreOrder(withCart, 'entry-102');
    const entry = getEntry(locked, 'entry-102');

    expect(entry?.preOrder).toEqual({ 'craft-ipa': 2 });
    expect(entry?.preOrderTotal).toBe(1004);
    expect(entry?.depositPaid).toBe(753);
  });

  it('applies staff queue transitions without changing removed state', () => {
    const base = createInitialState();
    const notified = notifyEntry(base, 'entry-101', new Date('2026-01-20T19:04:00.000Z'));
    expect(getEntry(notified, 'entry-101')?.status).toBe('NOTIFIED');

    const seated = seatEntry(notified, 'entry-101', new Date('2026-01-20T19:06:00.000Z'));
    const entry = getEntry(seated, 'entry-101');
    expect(entry?.status).toBe('SEATED');
    expect(entry?.tableId).toBeTruthy();
  });

  it('joins a diner into an invite session only once', () => {
    const base = createInitialState();
    const once = joinSharedSession(base, 'BR-101', 'Guest 2');
    const twice = joinSharedSession(once, 'BR-101', 'Guest 2');
    const session = getSessionForEntry(twice, 'entry-101');

    expect(session?.members.filter((member) => member === 'Guest 2')).toHaveLength(1);
  });

  it('reset restores the seeded queue in storage', () => {
    const storage = new MemoryStorage();
    const state = resetState(storage);

    expect(state.entries).toHaveLength(2);
    expect(storage.getItem('barrel-room-demo-state:v1')).toContain('BR-101');
  });
});
