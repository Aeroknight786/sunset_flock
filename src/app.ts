import './styles.css';
import { getMenuItem, menuCategories, tables, venue } from './demo-data';
import {
  type Cart,
  type DemoState,
  type QueueEntry,
  calculateCartTotal,
  countCartItems,
  getEntry,
  getQueuePosition,
  getSessionForEntry,
  getTableLabel,
  joinQueue,
  joinSharedSession,
  loadState,
  lockPreOrder,
  notifyEntry,
  removeEntry,
  resetState,
  saveState,
  seatEntry,
  updateSharedCart,
} from './store';

const appRoot = document.querySelector<HTMLDivElement>('#app');

if (!appRoot) {
  throw new Error('App root not found');
}

const app = appRoot;
let state = loadState();
let lastPaintedPath = '';

function basePath(): string {
  return window.location.pathname.startsWith('/sunset_flock') ? '/sunset_flock' : '';
}

function routePath(): string {
  const redirect = new URLSearchParams(window.location.search).get('route');
  if (redirect) {
    const cleanRedirect = redirect.startsWith('/') ? redirect : `/${redirect}`;
    window.history.replaceState({}, '', `${basePath()}${cleanRedirect}`);
    return cleanRedirect;
  }

  const base = basePath();
  const pathname = window.location.pathname;
  const withoutBase = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return withoutBase || '/';
}

function pathFor(path: string): string {
  return `${basePath()}${path}`;
}

function navigate(path: string): void {
  window.history.pushState({}, '', pathFor(path));
  render();
}

function updateState(next: DemoState): void {
  state = saveState(next);
  render();
}

function money(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[char] || char;
  });
}

function activeEntries(): QueueEntry[] {
  return state.entries.filter((entry) => entry.status !== 'REMOVED');
}

function renderShell(content: string): void {
  app.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <a class="brand" href="${pathFor('/')}" data-link>
          <span class="brand-mark">BR</span>
          <span>
            <strong>Barrel Room Demo</strong>
            <small>Static product walkthrough</small>
          </span>
        </a>
        <nav class="top-nav" aria-label="Demo views">
          <a href="${pathFor('/guest')}" data-link>Guest</a>
          <a href="${pathFor('/staff')}" data-link>Staff</a>
          <button class="link-button" type="button" data-reset-demo>Reset demo</button>
        </nav>
      </header>
      <main>${content}</main>
    </div>
  `;

  app.querySelectorAll<HTMLAnchorElement>('[data-link]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      event.preventDefault();
      const href = anchor.getAttribute('href') || pathFor('/');
      const next = href.startsWith(basePath()) ? href.slice(basePath().length) || '/' : href;
      navigate(next);
    });
  });

  app.querySelectorAll<HTMLButtonElement>('[data-reset-demo]').forEach((button) => {
    button.addEventListener('click', () => {
      state = resetState();
      navigate('/');
    });
  });
}

function heroStats(): string {
  const entries = activeEntries();
  const waiting = entries.filter((entry) => entry.status === 'WAITING').length;
  const lockedOrders = entries.filter((entry) => entry.depositPaid > 0).length;
  const seated = entries.filter((entry) => entry.status === 'SEATED').length;

  return `
    <div class="stat-grid" aria-label="Demo state summary">
      <div class="stat-card"><strong>${waiting}</strong><span>waiting now</span></div>
      <div class="stat-card"><strong>${lockedOrders}</strong><span>pre-orders locked</span></div>
      <div class="stat-card"><strong>${seated}</strong><span>seated parties</span></div>
    </div>
  `;
}

function renderHome(): void {
  renderShell(`
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">${venue.city} pilot concept</p>
        <h1>${venue.name}</h1>
        <p class="lede">${venue.tagline}</p>
        <p>${venue.promise}</p>
        <div class="hero-actions">
          <a class="button primary" href="${pathFor('/guest')}" data-link>Open Guest Demo</a>
          <a class="button secondary" href="${pathFor('/staff')}" data-link>Open Staff Demo</a>
        </div>
      </div>
      <aside class="demo-card">
        <div class="phone-frame">
          <div class="phone-top"></div>
          <div class="mini-screen">
            <span class="pill">Queue open</span>
            <h2>Shared pre-order ready before seating</h2>
            <p>Guests join from QR, build the first round together, and staff seat them from a single live queue board.</p>
            <div class="mini-order">
              <span>2x Kingfisher</span>
              <strong>${money(650)}</strong>
            </div>
            <div class="mini-order">
              <span>1x Paneer Tikka</span>
              <strong>${money(252)}</strong>
            </div>
          </div>
        </div>
      </aside>
    </section>
    ${heroStats()}
    <section class="section-grid">
      <article class="info-panel">
        <h2>What this demo proves</h2>
        <p>A lean, browser-only walkthrough of the core restaurant flow: queue join, pre-order, shared cart, and staff seating.</p>
      </article>
      <article class="info-panel">
        <h2>What is simulated</h2>
        <p>Payments, kitchen handoff, messaging, and persistence are mocked so the product can be explored from GitHub Pages.</p>
      </article>
      <article class="info-panel">
        <h2>Best walkthrough</h2>
        <p>Start as a guest, add a shared pre-order, then open the staff board and seat the same party.</p>
      </article>
    </section>
  `);
}

function renderGuestStart(): void {
  const activeEntry = state.activeGuestEntryId ? getEntry(state, state.activeGuestEntryId) : null;
  renderShell(`
    <section class="page-head">
      <p class="eyebrow">Guest flow</p>
      <h1>Join the Barrel Room queue</h1>
      <p>Enter a party, get a live wait state, and build the first round before the host calls you in.</p>
    </section>
    <section class="two-col">
      <form class="panel form-panel" data-join-form>
        <label>
          Guest name
          <input name="guestName" value="Aarav Mehta" autocomplete="name" required />
        </label>
        <label>
          Phone
          <input name="phone" value="9000000199" inputmode="tel" required />
        </label>
        <label>
          Party size
          <input name="partySize" value="4" inputmode="numeric" min="1" max="8" required />
        </label>
        <button class="button primary full" type="submit">Join queue</button>
      </form>
      <aside class="panel muted-panel">
        <h2>Already in the demo?</h2>
        ${
          activeEntry
            ? `<p>Your active party is <strong>${escapeHtml(activeEntry.displayRef)}</strong>.</p>
               <a class="button secondary full" href="${pathFor(`/guest/${activeEntry.id}`)}" data-link>Continue guest session</a>`
            : '<p>No active browser session yet. Join once to create one.</p>'
        }
        <hr />
        <p class="small-copy">This is local to your browser. Resetting the demo restores the seeded queue.</p>
      </aside>
    </section>
  `);

  app.querySelector<HTMLFormElement>('[data-join-form]')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formElement = event.currentTarget as HTMLFormElement;
    const form = new FormData(formElement);
    const result = joinQueue(state, {
      guestName: String(form.get('guestName') || ''),
      phone: String(form.get('phone') || ''),
      partySize: Number(form.get('partySize') || 2),
    });
    state = saveState(result.state);
    navigate(`/guest/${result.entry.id}`);
  });
}

function statusText(entry: QueueEntry): string {
  switch (entry.status) {
    case 'WAITING':
      return 'Waiting';
    case 'NOTIFIED':
      return 'Host called';
    case 'SEATED':
      return `Seated at ${getTableLabel(entry.tableId)}`;
    case 'REMOVED':
      return 'Removed';
  }
}

function renderStepBar(entry: QueueEntry): string {
  const steps = ['WAITING', 'NOTIFIED', 'SEATED'] as const;
  const activeIndex = Math.max(0, steps.indexOf(entry.status as 'WAITING' | 'NOTIFIED' | 'SEATED'));
  return `
    <div class="stepbar" aria-label="Queue progress">
      ${steps
        .map(
          (step, index) => `
            <div class="step ${index <= activeIndex ? 'active' : ''}">
              <span>${index + 1}</span>
              <strong>${step === 'WAITING' ? 'Wait' : step === 'NOTIFIED' ? 'Called' : 'Seated'}</strong>
            </div>
          `,
        )
        .join('')}
    </div>
  `;
}

function renderCartLines(cart: Cart): string {
  const entries = Object.entries(cart).filter(([, quantity]) => quantity > 0);
  if (!entries.length) return '<p class="empty">No items yet.</p>';

  return entries
    .map(([itemId, quantity]) => {
      const item = getMenuItem(itemId);
      if (!item) return '';
      return `
        <div class="cart-line">
          <span>${escapeHtml(item.name)} <small>x${quantity}</small></span>
          <strong>${money(item.price * quantity)}</strong>
        </div>
      `;
    })
    .join('');
}

function renderPseudoQr(value: string): string {
  const cells = Array.from({ length: 81 }, (_, index) => {
    const charCode = value.charCodeAt(index % value.length) || 1;
    const filled = index < 9 || index > 71 || index % 9 === 0 || index % 9 === 8 || (charCode + index) % 3 === 0;
    return `<span class="${filled ? 'filled' : ''}"></span>`;
  }).join('');
  return `<div class="pseudo-qr" aria-label="Demo invite code pattern">${cells}</div>`;
}

function renderGuestEntry(entryId: string): void {
  const entry = getEntry(state, entryId);
  if (!entry) {
    renderShell(`
      <section class="page-head">
        <h1>Guest session not found</h1>
        <p>Reset the demo or join the queue again.</p>
        <a class="button primary" href="${pathFor('/guest')}" data-link>Join queue</a>
      </section>
    `);
    return;
  }

  const session = getSessionForEntry(state, entry.id);
  const position = getQueuePosition(state, entry.id);
  const inviteLink = `${window.location.origin}${pathFor(`/guest/${entry.id}`)}?invite=${session?.inviteCode || entry.displayRef}`;
  const locked = entry.depositPaid > 0;
  const activeCart = session?.cart || {};
  const cartTotal = calculateCartTotal(activeCart);
  const inviteParam = new URLSearchParams(window.location.search).get('invite');

  if (inviteParam && session && !session.members.includes('Guest 2')) {
    state = saveState(joinSharedSession(state, inviteParam, 'Guest 2'));
  }

  renderShell(`
    <section class="page-head compact">
      <p class="eyebrow">Guest session ${escapeHtml(entry.displayRef)}</p>
      <h1>${statusText(entry)}</h1>
      <p>${
        entry.status === 'SEATED'
          ? 'Your table is ready. The locked pre-order is visible to staff.'
          : `Position ${position || '-'} in queue, approximately ${entry.etaMinutes} minutes.`
      }</p>
    </section>
    ${renderStepBar(entry)}
    <section class="two-col">
      <article class="panel">
        <div class="panel-head">
          <span class="pill">${escapeHtml(entry.displayRef)}</span>
          <span class="status ${entry.status.toLowerCase()}">${statusText(entry)}</span>
        </div>
        <h2>${escapeHtml(entry.guestName)} party of ${entry.partySize}</h2>
        <p class="small-copy">Phone identity: ${escapeHtml(entry.phone)}</p>
        <div class="detail-grid">
          <div><span>ETA</span><strong>${entry.etaMinutes || 0} min</strong></div>
          <div><span>Deposit</span><strong>${money(entry.depositPaid)}</strong></div>
          <div><span>Members</span><strong>${session?.members.length || 1}</strong></div>
          <div><span>Table</span><strong>${getTableLabel(entry.tableId)}</strong></div>
        </div>
        <div class="actions-row">
          <a class="button primary" href="${pathFor(`/guest/${entry.id}/preorder`)}" data-link>${locked ? 'Edit shared cart' : 'Build pre-order'}</a>
          <button class="button secondary" type="button" data-show-invite>Invite diner</button>
        </div>
      </article>
      <aside class="panel">
        <h2>Shared cart</h2>
        <p class="small-copy">${escapeHtml(session?.members.join(', ') || 'Host')} can add to this round.</p>
        ${renderCartLines(activeCart)}
        <div class="cart-total">
          <span>Total</span>
          <strong>${money(cartTotal)}</strong>
        </div>
        ${
          locked
            ? `<div class="success-box">Mock deposit captured: ${money(entry.depositPaid)}. Pre-order is locked for staff.</div>`
            : '<p class="small-copy">The deposit is captured instantly in this static demo.</p>'
        }
      </aside>
    </section>
    <section class="panel invite-panel" hidden data-invite-panel>
      <div>
        <p class="eyebrow">Invite preview</p>
        <h2>Bring another diner into the shared cart</h2>
        <p class="small-copy">Copyable demo link: <code>${escapeHtml(inviteLink)}</code></p>
        <button class="button secondary" type="button" data-copy-invite>Copy link</button>
        <button class="button primary" type="button" data-join-friend>Simulate diner joining</button>
      </div>
      ${renderPseudoQr(inviteLink)}
    </section>
  `);

  app.querySelector<HTMLButtonElement>('[data-show-invite]')?.addEventListener('click', () => {
    app.querySelector<HTMLElement>('[data-invite-panel]')?.removeAttribute('hidden');
  });

  app.querySelector<HTMLButtonElement>('[data-copy-invite]')?.addEventListener('click', async () => {
    await navigator.clipboard?.writeText(inviteLink).catch(() => undefined);
  });

  app.querySelector<HTMLButtonElement>('[data-join-friend]')?.addEventListener('click', () => {
    if (!session) return;
    updateState(joinSharedSession(state, session.inviteCode, 'Guest 2'));
  });
}

function renderMenuPicker(sessionId: string, cart: Cart): string {
  return menuCategories
    .map(
      (category) => `
        <section class="menu-category">
          <h2>${escapeHtml(category.name)}</h2>
          <div class="menu-grid">
            ${category.items
              .map(
                (item) => `
                  <article class="menu-card">
                    <div>
                      <h3>${escapeHtml(item.name)}</h3>
                      <p>${escapeHtml(item.description)}</p>
                      <div class="tag-row">${item.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
                    </div>
                    <div class="menu-card-bottom">
                      <strong>${money(item.price)}</strong>
                      <div class="qty-control" data-session-id="${escapeHtml(sessionId)}" data-item-id="${escapeHtml(item.id)}">
                        <button type="button" data-cart-delta="-1" aria-label="Remove ${escapeHtml(item.name)}">-</button>
                        <span>${cart[item.id] || 0}</span>
                        <button type="button" data-cart-delta="1" aria-label="Add ${escapeHtml(item.name)}">+</button>
                      </div>
                    </div>
                  </article>
                `,
              )
              .join('')}
          </div>
        </section>
      `,
    )
    .join('');
}

function renderPreOrder(entryId: string): void {
  const entry = getEntry(state, entryId);
  const session = getSessionForEntry(state, entryId);
  if (!entry || !session) {
    navigate('/guest');
    return;
  }

  const cartTotal = calculateCartTotal(session.cart);
  const itemCount = countCartItems(session.cart);
  const deposit = Math.round(cartTotal * (venue.depositPercent / 100));

  renderShell(`
    <section class="page-head compact">
      <p class="eyebrow">Pre-order</p>
      <h1>Build the first round together</h1>
      <p>The shared cart belongs to party ${escapeHtml(entry.displayRef)}. Locking it captures a mock deposit.</p>
    </section>
    <section class="preorder-layout">
      <div>
        ${renderMenuPicker(session.id, session.cart)}
      </div>
      <aside class="panel sticky-summary">
        <h2>Shared pre-order</h2>
        <p class="small-copy">${itemCount} item${itemCount === 1 ? '' : 's'} across ${session.members.length} diner${session.members.length === 1 ? '' : 's'}.</p>
        ${renderCartLines(session.cart)}
        <div class="cart-total">
          <span>Total</span>
          <strong>${money(cartTotal)}</strong>
        </div>
        <div class="cart-total subtle">
          <span>Mock deposit ${venue.depositPercent}%</span>
          <strong>${money(deposit)}</strong>
        </div>
        <button class="button primary full" type="button" data-pay-deposit ${itemCount ? '' : 'disabled'}>Pay mock deposit</button>
        <a class="button ghost full" href="${pathFor(`/guest/${entry.id}`)}" data-link>Back to queue</a>
      </aside>
    </section>
  `);

  app.querySelectorAll<HTMLElement>('[data-session-id][data-item-id]').forEach((control) => {
    control.querySelectorAll<HTMLButtonElement>('[data-cart-delta]').forEach((button) => {
      button.addEventListener('click', () => {
        const itemId = control.dataset.itemId;
        const delta = Number(button.dataset.cartDelta || 0);
        if (!itemId) return;
        state = saveState(updateSharedCart(state, session.id, itemId, delta));
        renderPreOrder(entry.id);
      });
    });
  });

  app.querySelector<HTMLButtonElement>('[data-pay-deposit]')?.addEventListener('click', () => {
    state = saveState(lockPreOrder(state, entry.id));
    navigate(`/guest/${entry.id}`);
  });
}

function renderStaffDashboard(): void {
  const entries = activeEntries();
  const seated = entries.filter((entry) => entry.status === 'SEATED');
  const waiting = entries.filter((entry) => entry.status === 'WAITING' || entry.status === 'NOTIFIED');

  renderShell(`
    <section class="page-head compact">
      <p class="eyebrow">Staff board</p>
      <h1>Tonight's queue</h1>
      <p>See waiting parties, locked pre-orders, shared cart signals, and seat guests from one static control room.</p>
    </section>
    <div class="staff-stats">
      <div><span>Waiting</span><strong>${waiting.length}</strong></div>
      <div><span>Seated</span><strong>${seated.length}</strong></div>
      <div><span>Tables</span><strong>${tables.length}</strong></div>
    </div>
    <section class="queue-list">
      ${entries.map(renderStaffQueueCard).join('')}
    </section>
  `);

  app.querySelectorAll<HTMLButtonElement>('[data-notify-entry]').forEach((button) => {
    button.addEventListener('click', () => updateState(notifyEntry(state, button.dataset.notifyEntry || '')));
  });

  app.querySelectorAll<HTMLButtonElement>('[data-seat-entry]').forEach((button) => {
    button.addEventListener('click', () => updateState(seatEntry(state, button.dataset.seatEntry || '')));
  });

  app.querySelectorAll<HTMLButtonElement>('[data-remove-entry]').forEach((button) => {
    button.addEventListener('click', () => updateState(removeEntry(state, button.dataset.removeEntry || '')));
  });
}

function renderStaffQueueCard(entry: QueueEntry): string {
  const session = getSessionForEntry(state, entry.id);
  const cartCount = session ? countCartItems(session.cart) : 0;
  const locked = entry.depositPaid > 0;

  return `
    <article class="queue-card" data-entry-card="${escapeHtml(entry.id)}">
      <div class="queue-main">
        <div>
          <div class="panel-head">
            <span class="pill">${escapeHtml(entry.displayRef)}</span>
            <span class="status ${entry.status.toLowerCase()}">${statusText(entry)}</span>
          </div>
          <h2>${escapeHtml(entry.guestName)} <span>party of ${entry.partySize}</span></h2>
          <p class="small-copy">${session?.members.length || 1} diner${session?.members.length === 1 ? '' : 's'} in shared session</p>
        </div>
        <div class="queue-metrics">
          <div><span>ETA</span><strong>${entry.etaMinutes}m</strong></div>
          <div><span>Cart</span><strong>${cartCount}</strong></div>
          <div><span>Deposit</span><strong>${money(entry.depositPaid)}</strong></div>
        </div>
      </div>
      <div class="staff-order">
        <strong>${locked ? 'Locked pre-order' : 'Draft cart'}</strong>
        ${renderCartLines(locked ? entry.preOrder : session?.cart || {})}
      </div>
      <div class="actions-row">
        <button class="button secondary" type="button" data-notify-entry="${escapeHtml(entry.id)}" ${entry.status !== 'WAITING' ? 'disabled' : ''}>Notify</button>
        <button class="button primary" type="button" data-seat-entry="${escapeHtml(entry.id)}" ${entry.status === 'SEATED' ? 'disabled' : ''}>Seat party</button>
        <button class="button ghost danger" type="button" data-remove-entry="${escapeHtml(entry.id)}">Remove</button>
      </div>
    </article>
  `;
}

function render(): void {
  state = loadState();
  const path = routePath();
  lastPaintedPath = path;
  const segments = path.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);

  if (!segments.length) {
    renderHome();
    return;
  }

  if (segments[0] === 'guest' && segments.length === 1) {
    renderGuestStart();
    return;
  }

  if (segments[0] === 'guest' && segments[1] && segments[2] === 'preorder') {
    renderPreOrder(segments[1]);
    return;
  }

  if (segments[0] === 'guest' && segments[1]) {
    renderGuestEntry(segments[1]);
    return;
  }

  if (segments[0] === 'staff') {
    renderStaffDashboard();
    return;
  }

  renderHome();
}

window.addEventListener('popstate', render);
window.addEventListener('storage', (event) => {
  if (event.key) render();
});

window.setInterval(() => {
  const path = routePath();
  if (path === lastPaintedPath && (path.startsWith('/guest/') || path === '/staff')) {
    render();
  }
}, 2500);

render();
