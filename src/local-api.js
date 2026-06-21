(function () {
  const API_PREFIX = '/api/v1';
  const STORAGE_KEY = 'sunset_flock_state_v1';
  const STATE_VERSION = 1;
  const VENUE_ID = 'venue_barrel_room';
  const VENUE_SLUG = 'the-barrel-room-koramangala';
  const STAFF_CODE = '123456';

  const clone = (value) => JSON.parse(JSON.stringify(value));
  const nowIso = () => new Date().toISOString();
  const addMinutes = (dateIso, minutes) => new Date(new Date(dateIso).getTime() + minutes * 60000).toISOString();

  const venueFixture = {
    id: VENUE_ID,
    name: 'The Barrel Room',
    slug: VENUE_SLUG,
    address: '12, 80 Feet Road, Koramangala 4th Block',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560034',
    phone: '9876543210',
    email: 'ops@barrelroom.co',
    gstin: '29AABCU9603R1ZX',
    licenceType: 'LICENSED_BAR',
    depositPercent: 75,
    isQueueOpen: true,
    tableReadyWindowMin: 10,
    maxQueueSize: 200,
    brandConfig: {
      displayName: 'The Barrel Room',
      shortName: 'Barrel Room',
      tagline: 'Queue - Pre-order - Pay',
      themeKey: 'default',
    },
    featureConfig: {
      guestQueue: true,
      preOrder: true,
      partyShare: true,
      seatedOrdering: true,
      finalPayment: true,
      staffConsole: true,
      adminConsole: true,
      flowLog: true,
      historyTab: true,
      refunds: true,
      offlineSettle: true,
      bulkClear: true,
      guestAccess: true,
    },
    uiConfig: {
      landingMode: 'venue',
      defaultGuestTray: 'menu',
      showContinueEntry: true,
      showQueuePosition: true,
      supportCopy: 'Join the queue, pre-order before seating, and settle the balance once the table is live.',
    },
    opsConfig: {
      queueDispatchMode: 'AUTO_TABLE',
      tableSourceMode: 'MANUAL',
      joinConfirmationMode: 'WEB_ONLY',
      readyNotificationChannels: ['WEB'],
      readyReminderEnabled: false,
      readyReminderOffsetMin: 1,
      expiryNotificationEnabled: false,
      guestWaitFormula: 'LEGACY_TURN_HEURISTIC',
      waitEstimateDecayEnabled: true,
      waitEstimateBaseMin: 3,
      waitEstimateStepMin: 5,
      waitEstimateMaxMin: 30,
      contentMode: 'DEFAULT',
    },
  };

  const menuCategories = [
    {
      id: 'cat_drinks',
      name: 'Drinks',
      sortOrder: 1,
      items: [
        menuItem('item_kingfisher', 'Kingfisher Premium 650ml', '', 27500, 18, true, true, 1),
        menuItem('item_old_monk_cola', 'Old Monk + Cola', '', 32000, 18, true, true, 2),
        menuItem('item_craft_ipa', 'Craft IPA (500ml)', '', 42500, 18, true, true, 3),
        menuItem('item_fresh_lime_soda', 'Fresh Lime Soda', '', 9000, 5, true, false, 4),
      ],
    },
    {
      id: 'cat_starters',
      name: 'Starters',
      sortOrder: 2,
      items: [
        menuItem('item_chicken_65', 'Chicken 65', '', 28000, 5, false, false, 1),
        menuItem('item_paneer_tikka', 'Paneer Tikka', '', 24000, 5, true, false, 2),
        menuItem('item_nachos_salsa', 'Nachos with Salsa', '', 18000, 5, true, false, 3),
      ],
    },
  ];

  const staffFixture = [
    { id: 'staff_owner', name: 'Arjun Sharma', phone: '9000000001', role: 'OWNER', venueId: VENUE_ID },
    { id: 'staff_manager', name: 'Priya Nair', phone: '9000000002', role: 'MANAGER', venueId: VENUE_ID },
    { id: 'staff_floor', name: 'Rahul D', phone: '9000000003', role: 'STAFF', venueId: VENUE_ID },
  ];

  const tableFixture = [
    table('table_t1', 'T1', 2, 'Bar'),
    table('table_t2', 'T2', 2, 'Bar'),
    table('table_t3', 'T3', 4, 'Indoor'),
    table('table_t4', 'T4', 4, 'Indoor'),
    table('table_t5', 'T5', 4, 'Indoor'),
    table('table_t6', 'T6', 6, 'Indoor'),
    table('table_r1', 'R1', 4, 'Rooftop'),
    table('table_r2', 'R2', 4, 'Rooftop'),
    table('table_r3', 'R3', 6, 'Rooftop'),
    table('table_r4', 'R4', 8, 'Rooftop'),
  ];

  function menuItem(id, name, description, priceExGst, gstPercent, isVeg, isAlcohol, sortOrder) {
    return {
      id,
      categoryId: '',
      name,
      description,
      priceExGst,
      gstPercent,
      isVeg,
      isAlcohol,
      isAvailable: true,
      sortOrder,
    };
  }

  function table(id, label, capacity, section) {
    return { id, venueId: VENUE_ID, label, capacity, section, status: 'FREE' };
  }

  function createSeedState() {
    const joinedAt = new Date(Date.now() - 12 * 60000).toISOString();
    const entry = {
      id: 'entry_seed_maya',
      venueId: VENUE_ID,
      venueSlug: VENUE_SLUG,
      guestName: 'Maya Rao',
      guestPhone: '9876500001',
      partySize: 2,
      seatingPreference: 'FIRST_AVAILABLE',
      guestNotes: 'Prefers bar seating if available.',
      status: 'WAITING',
      position: 1,
      estimatedWaitMin: 3,
      waitEstimateFloorMin: 3,
      waitEstimateStartedAt: joinedAt,
      otp: '184921',
      displayRef: 'BR-001',
      guestToken: 'guest_entry_seed_maya',
      joinedAt,
      createdAt: joinedAt,
      updatedAt: joinedAt,
      notifiedAt: null,
      tableReadyDeadlineAt: null,
      tableReadyExpiredAt: null,
      tableId: null,
      depositPaid: 0,
      preOrderTotal: 0,
      finalPaid: 0,
      completedAt: null,
    };
    const session = createPartySession(entry);
    return {
      version: STATE_VERSION,
      venueOverrides: {},
      entries: [entry],
      tables: clone(tableFixture),
      orders: [],
      partySessions: { [session.id]: session },
      activity: { [entry.id]: [activity('QUEUE_JOINED', 'Guest joined queue.', joinedAt)] },
      tableEvents: [],
      counters: { entry: 2, order: 1, session: 2, participant: 2, table: 11, category: 3, item: 8 },
    };
  }

  function loadState() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (stored && stored.version === STATE_VERSION) {
        resequence(stored);
        return stored;
      }
    } catch (_error) {
      localStorage.removeItem(STORAGE_KEY);
    }
    const seeded = createSeedState();
    saveState(seeded);
    return seeded;
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getVenue(state) {
    const venue = { ...clone(venueFixture), ...clone(state.venueOverrides || {}) };
    venue.brandConfig = { ...venueFixture.brandConfig, ...(state.venueOverrides?.brandConfig || {}) };
    venue.featureConfig = { ...venueFixture.featureConfig, ...(state.venueOverrides?.featureConfig || {}) };
    venue.uiConfig = { ...venueFixture.uiConfig, ...(state.venueOverrides?.uiConfig || {}) };
    venue.opsConfig = { ...venueFixture.opsConfig, ...(state.venueOverrides?.opsConfig || {}) };
    venue.config = {
      brandConfig: venue.brandConfig,
      featureConfig: venue.featureConfig,
      uiConfig: venue.uiConfig,
      opsConfig: venue.opsConfig,
    };
    venue.menuCategories = clone(menuCategories).map((category) => ({
      ...category,
      items: category.items.map((item) => ({ ...item, categoryId: category.id })),
    }));
    venue.contentBlocks = [];
    return venue;
  }

  function publicVenue(state) {
    const venue = getVenue(state);
    return {
      id: venue.id,
      name: venue.name,
      slug: venue.slug,
      city: venue.city,
      address: venue.address,
      depositPercent: venue.depositPercent,
      isQueueOpen: venue.isQueueOpen,
      brandConfig: venue.brandConfig,
      featureConfig: venue.featureConfig,
      uiConfig: venue.uiConfig,
      opsConfig: venue.opsConfig,
      config: venue.config,
    };
  }

  function createPartySession(entry) {
    const sessionId = `party_${entry.id}`;
    return {
      id: sessionId,
      venueId: VENUE_ID,
      queueEntryId: entry.id,
      joinToken: `join_${entry.id}`,
      status: 'ACTIVE',
      queueStatus: entry.status,
      createdAt: entry.createdAt,
      updatedAt: entry.updatedAt,
      participants: [
        {
          id: `participant_${entry.id}_host`,
          displayName: entry.guestName,
          isHost: true,
          joinedAt: entry.createdAt,
        },
      ],
      bucket: [],
    };
  }

  function getSessionForEntry(state, entry) {
    let session = Object.values(state.partySessions).find((item) => item.queueEntryId === entry.id);
    if (!session) {
      session = createPartySession(entry);
      state.partySessions[session.id] = session;
    }
    session.queueStatus = entry.status;
    session.updatedAt = nowIso();
    return session;
  }

  function activity(type, message, at = nowIso()) {
    return { id: `act_${Math.random().toString(36).slice(2)}`, type, message, createdAt: at };
  }

  function addActivity(state, entryId, type, message) {
    state.activity[entryId] = state.activity[entryId] || [];
    state.activity[entryId].unshift(activity(type, message));
  }

  function resequence(state) {
    const waiting = state.entries
      .filter((entry) => entry.status === 'WAITING' || entry.status === 'NOTIFIED')
      .sort((left, right) => new Date(left.joinedAt).getTime() - new Date(right.joinedAt).getTime());
    waiting.forEach((entry, index) => {
      entry.position = index + 1;
      if (entry.status === 'WAITING') {
        entry.estimatedWaitMin = Math.max(3, 3 + index * 5);
      }
    });
  }

  function findEntry(state, entryId) {
    const entry = state.entries.find((item) => item.id === entryId);
    if (!entry) throw notFound('Queue entry not found');
    return entry;
  }

  function findTable(state, tableId) {
    const tableRow = state.tables.find((item) => item.id === tableId);
    if (!tableRow) throw notFound('Table not found');
    return tableRow;
  }

  function entryPayload(state, entry) {
    const tableRow = entry.tableId ? state.tables.find((item) => item.id === entry.tableId) || null : null;
    const orders = state.orders.filter((order) => order.queueEntryId === entry.id);
    const session = getSessionForEntry(state, entry);
    return {
      ...clone(entry),
      table: tableRow ? clone(tableRow) : null,
      orders: clone(orders),
      partySession: { id: session.id, joinToken: session.joinToken },
    };
  }

  function activeQueue(state) {
    resequence(state);
    return state.entries
      .filter((entry) => ['WAITING', 'NOTIFIED', 'SEATED'].includes(entry.status))
      .sort((left, right) => {
        const statusRank = { NOTIFIED: 0, WAITING: 1, SEATED: 2 };
        return (statusRank[left.status] ?? 9) - (statusRank[right.status] ?? 9)
          || (left.position || 99) - (right.position || 99)
          || new Date(left.joinedAt).getTime() - new Date(right.joinedAt).getTime();
      })
      .map((entry) => entryPayload(state, entry));
  }

  function closedQueue(state) {
    return state.entries
      .filter((entry) => ['COMPLETED', 'CANCELLED', 'NO_SHOW'].includes(entry.status))
      .sort((left, right) => new Date(right.completedAt || right.updatedAt).getTime() - new Date(left.completedAt || left.updatedAt).getTime())
      .map((entry) => entryPayload(state, entry));
  }

  function findMenuItem(menuItemId) {
    for (const category of menuCategories) {
      const item = category.items.find((candidate) => candidate.id === menuItemId);
      if (item) return item;
    }
    throw notFound('Menu item not found');
  }

  function lineFromItem(input) {
    const item = findMenuItem(input.menuItemId);
    const quantity = Math.max(1, Number(input.quantity || 1));
    const unitTotal = item.priceExGst + Math.round(item.priceExGst * ((item.gstPercent || 0) / 100));
    return {
      menuItemId: item.id,
      name: item.name,
      quantity,
      unitPriceIncGst: unitTotal,
      totalIncGst: unitTotal * quantity,
    };
  }

  function orderTotal(lines) {
    return lines.reduce((sum, line) => sum + line.totalIncGst, 0);
  }

  function createOrder(state, entry, type, items) {
    const lines = items.map(lineFromItem);
    const total = orderTotal(lines);
    const order = {
      id: `order_${state.counters.order++}`,
      venueId: VENUE_ID,
      queueEntryId: entry.id,
      type,
      status: type === 'PRE_ORDER' ? 'PENDING_PAYMENT' : 'SUBMITTED',
      items: lines,
      subtotalExGst: Math.round(total / 1.08),
      totalIncGst: total,
      total,
      createdAt: nowIso(),
      updatedAt: nowIso(),
    };
    state.orders.push(order);
    addActivity(state, entry.id, type === 'PRE_ORDER' ? 'PREORDER_CREATED' : 'TABLE_ORDER_CREATED', 'Order created.');
    return order;
  }

  function billForEntry(state, entry) {
    const orders = state.orders.filter((order) => order.queueEntryId === entry.id);
    const totalIncGst = orders.reduce((sum, order) => sum + (order.totalIncGst || 0), 0);
    const subtotalExGst = orders.reduce((sum, order) => sum + (order.subtotalExGst || Math.round((order.totalIncGst || 0) / 1.08)), 0);
    const tax = Math.max(0, totalIncGst - subtotalExGst);
    const paid = (entry.depositPaid || 0) + (entry.finalPaid || 0);
    return {
      queueEntryId: entry.id,
      orders: clone(orders),
      summary: {
        subtotalExGst,
        cgst: Math.round(tax / 2),
        sgst: tax - Math.round(tax / 2),
        totalIncGst,
        depositPaid: entry.depositPaid || 0,
        balanceDue: Math.max(0, totalIncGst - paid),
      },
    };
  }

  function selectTable(state, entry, requestedTableId) {
    if (requestedTableId) return findTable(state, requestedTableId);
    const candidates = state.tables
      .filter((item) => (item.status === 'FREE' || item.status === 'RESERVED') && item.capacity >= entry.partySize)
      .sort((left, right) => left.capacity - right.capacity);
    if (!candidates.length) throw badRequest('No compatible free table is available.');
    return candidates[0];
  }

  function notifyEntry(state, entry, windowMin) {
    const notifiedAt = nowIso();
    const tableRow = selectTable(state, entry, entry.tableId || null);
    entry.status = 'NOTIFIED';
    entry.notifiedAt = notifiedAt;
    entry.tableReadyDeadlineAt = addMinutes(notifiedAt, Number(windowMin) || 10);
    entry.tableReadyExpiredAt = null;
    entry.tableId = tableRow.id;
    entry.updatedAt = notifiedAt;
    tableRow.status = 'RESERVED';
    addActivity(state, entry.id, 'QUEUE_NOTIFIED', 'Guest called to host desk.');
  }

  function seatEntry(state, entry, tableId) {
    const tableRow = selectTable(state, entry, tableId || entry.tableId);
    entry.status = 'SEATED';
    entry.position = null;
    entry.tableId = tableRow.id;
    entry.updatedAt = nowIso();
    tableRow.status = 'OCCUPIED';
    addActivity(state, entry.id, 'QUEUE_SEATED', `Guest seated at ${tableRow.label}.`);
    const session = getSessionForEntry(state, entry);
    session.queueStatus = 'SEATED';
  }

  function closeEntry(state, entry, status) {
    entry.status = status;
    entry.position = null;
    entry.completedAt = nowIso();
    entry.updatedAt = entry.completedAt;
    if (entry.tableId) {
      const tableRow = state.tables.find((item) => item.id === entry.tableId);
      if (tableRow) tableRow.status = status === 'COMPLETED' ? 'CLEARING' : 'FREE';
    }
    addActivity(state, entry.id, status, `Entry moved to ${status}.`);
  }

  function statsForState(state) {
    const orders = state.orders;
    const totalRevenuePaise = orders.reduce((sum, order) => sum + (order.totalIncGst || 0), 0);
    return {
      today: {
        totalQueueJoins: state.entries.length,
        avgWaitMin: 9,
        totalPayments: orders.filter((order) => order.status !== 'PENDING_PAYMENT').length,
        totalRevenuePaise,
        platformFeePaise: Math.round(totalRevenuePaise * 0.015),
      },
      tables: state.tables.reduce((acc, item) => {
        acc[item.status] = (acc[item.status] || 0) + 1;
        return acc;
      }, {}),
    };
  }

  function parseBody(init) {
    if (!init?.body) return {};
    try {
      return JSON.parse(init.body);
    } catch (_error) {
      return {};
    }
  }

  function json(data, status = 200) {
    return new Response(JSON.stringify({ success: status < 400, data, error: status >= 400 ? data?.message || data : undefined }), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  function badRequest(message) {
    const error = new Error(message);
    error.status = 400;
    return error;
  }

  function notFound(message) {
    const error = new Error(message);
    error.status = 404;
    return error;
  }

  async function handle(path, method, body) {
    const state = loadState();
    let data;
    let save = false;

    if (method === 'GET' && path === '/venues/public') {
      return [publicVenue(state)];
    }
    if (method === 'GET' && (path === `/venues/${VENUE_SLUG}` || path === `/venues/${VENUE_SLUG}/lite`)) {
      return getVenue(state);
    }
    if (method === 'GET' && path === '/venues/stats/today') {
      return statsForState(state);
    }
    if (method === 'PATCH' && path === '/venues/config') {
      state.venueOverrides = state.venueOverrides || {};
      for (const [key, value] of Object.entries(body || {})) {
        if (['brandConfig', 'featureConfig', 'uiConfig', 'opsConfig'].includes(key)) {
          state.venueOverrides[key] = { ...(state.venueOverrides[key] || {}), ...(value || {}) };
        } else {
          state.venueOverrides[key] = value;
        }
      }
      save = true;
      data = getVenue(state);
    } else if (method === 'POST' && path === '/auth/staff/otp/send') {
      data = { otp: STAFF_CODE };
    } else if (method === 'POST' && path === '/auth/staff/otp/verify') {
      if (String(body.code || '') !== STAFF_CODE) throw badRequest('Invalid code.');
      const phone = String(body.phone || '');
      const staff = staffFixture.find((item) => item.phone === phone) || staffFixture[1];
      data = { token: `staff_${staff.id}_${Date.now()}`, staff };
    } else if (method === 'POST' && path === '/queue') {
      const joinedAt = nowIso();
      const id = `entry_${state.counters.entry++}`;
      const entry = {
        id,
        venueId: VENUE_ID,
        venueSlug: VENUE_SLUG,
        guestName: String(body.guestName || 'Guest').trim() || 'Guest',
        guestPhone: String(body.guestPhone || '').trim() || '9999999999',
        partySize: Math.max(1, Number(body.partySize || 2)),
        seatingPreference: body.seatingPreference || 'FIRST_AVAILABLE',
        guestNotes: body.guestNotes || '',
        status: 'WAITING',
        position: 1,
        estimatedWaitMin: 3,
        waitEstimateFloorMin: 3,
        waitEstimateStartedAt: joinedAt,
        otp: String(Math.floor(100000 + Math.random() * 900000)),
        displayRef: `BR-${String(state.counters.entry - 1).padStart(3, '0')}`,
        guestToken: `guest_${id}_${Date.now()}`,
        joinedAt,
        createdAt: joinedAt,
        updatedAt: joinedAt,
        notifiedAt: null,
        tableReadyDeadlineAt: null,
        tableReadyExpiredAt: null,
        tableId: null,
        depositPaid: 0,
        preOrderTotal: 0,
        finalPaid: 0,
        completedAt: null,
      };
      state.entries.push(entry);
      state.partySessions[createPartySession(entry).id] = createPartySession(entry);
      addActivity(state, entry.id, 'QUEUE_JOINED', 'Guest joined queue.');
      resequence(state);
      save = true;
      data = entryPayload(state, entry);
    } else if (method === 'GET' && (path === '/queue/live' || path === '/queue/live-snapshot')) {
      data = activeQueue(state);
    } else if (method === 'GET' && path === '/queue/history/recent') {
      data = closedQueue(state).slice(0, 20);
    } else if (method === 'POST' && path === '/queue/clear-active') {
      let cleared = 0;
      state.entries.forEach((entry) => {
        if (entry.status === 'WAITING' || entry.status === 'NOTIFIED') {
          closeEntry(state, entry, 'CANCELLED');
          cleared += 1;
        }
      });
      resequence(state);
      save = true;
      data = { cleared };
    } else if (method === 'POST' && path === '/queue/clear-all') {
      let cleared = 0;
      state.entries.forEach((entry) => {
        if (['WAITING', 'NOTIFIED', 'SEATED'].includes(entry.status)) {
          closeEntry(state, entry, entry.status === 'SEATED' ? 'COMPLETED' : 'CANCELLED');
          cleared += 1;
        }
      });
      save = true;
      data = { cleared };
    } else if (method === 'POST' && path === '/queue/seat') {
      const entry = body.entryId
        ? findEntry(state, body.entryId)
        : state.entries.find((item) => item.otp === String(body.otp || '') && ['WAITING', 'NOTIFIED'].includes(item.status));
      if (!entry || entry.otp !== String(body.otp || entry.otp)) throw badRequest('Guest OTP did not match an active queue entry.');
      seatEntry(state, entry, body.tableId || entry.tableId);
      resequence(state);
      save = true;
      data = { entry: entryPayload(state, entry), preOrderSync: { status: 'READY' } };
    } else if (path.startsWith('/queue/')) {
      const [, , entryId, action] = path.split('/');
      const entry = findEntry(state, entryId);
      if (method === 'GET' && !action) {
        data = entryPayload(state, entry);
      } else if (method === 'GET' && action === 'status') {
        data = entryPayload(state, entry);
      } else if (method === 'POST' && action === 'session') {
        if (String(body.otp || '') !== entry.otp) throw badRequest('Guest OTP did not match this entry.');
        data = { guestToken: entry.guestToken };
      } else if (method === 'DELETE' && action === 'leave') {
        closeEntry(state, entry, 'CANCELLED');
        resequence(state);
        save = true;
        data = entryPayload(state, entry);
      } else if (method === 'DELETE' && !action) {
        closeEntry(state, entry, 'CANCELLED');
        resequence(state);
        save = true;
        data = entryPayload(state, entry);
      } else if (method === 'POST' && action === 'notify') {
        notifyEntry(state, entry, body.windowMin || 10);
        resequence(state);
        save = true;
        data = entryPayload(state, entry);
      } else if (method === 'POST' && action === 'nudge') {
        addActivity(state, entry.id, 'QUEUE_NUDGED', 'Guest reminder sent.');
        save = true;
        data = entryPayload(state, entry);
      } else if (method === 'POST' && action === 'no-show') {
        closeEntry(state, entry, 'NO_SHOW');
        resequence(state);
        save = true;
        data = entryPayload(state, entry);
      } else if (method === 'POST' && action === 'reorder') {
        const waiting = state.entries.filter((item) => item.status === 'WAITING').sort((a, b) => a.position - b.position);
        const index = waiting.findIndex((item) => item.id === entry.id);
        const swapIndex = body.direction === 'UP' ? index - 1 : index + 1;
        if (index >= 0 && waiting[swapIndex]) {
          const leftJoined = waiting[index].joinedAt;
          waiting[index].joinedAt = waiting[swapIndex].joinedAt;
          waiting[swapIndex].joinedAt = leftJoined;
        }
        resequence(state);
        save = true;
        data = entryPayload(state, entry);
      } else if (method === 'POST' && action === 'checkout') {
        closeEntry(state, entry, 'COMPLETED');
        save = true;
        data = entryPayload(state, entry);
      } else if (method === 'GET' && action === 'activity') {
        data = state.activity[entry.id] || [];
      } else if (method === 'GET' && action === 'flow') {
        data = state.activity[entry.id] || [];
      } else if (method === 'POST' && action === 'access-link' && path.endsWith('/redeem')) {
        data = { guestToken: entry.guestToken, queueEntryId: entry.id };
      } else {
        throw notFound('Unsupported queue route.');
      }
    } else if (method === 'GET' && path === '/tables') {
      data = clone(state.tables);
    } else if (method === 'POST' && path === '/tables') {
      const next = table(`table_${state.counters.table++}`, body.label || `T${state.counters.table}`, Number(body.capacity || 2), body.section || 'Indoor');
      state.tables.push(next);
      save = true;
      data = next;
    } else if (method === 'POST' && path === '/tables/reset-all') {
      state.tables.forEach((item) => { item.status = 'FREE'; });
      save = true;
      data = { reset: state.tables.length };
    } else if (method === 'GET' && path === '/tables/events/recent') {
      data = clone(state.tableEvents || []);
    } else if (path.startsWith('/tables/') && path.endsWith('/status') && method === 'PATCH') {
      const tableId = path.split('/')[2];
      const tableRow = findTable(state, tableId);
      tableRow.status = body.status || tableRow.status;
      state.tableEvents.unshift({ id: `table_event_${Date.now()}`, tableId, status: tableRow.status, createdAt: nowIso() });
      save = true;
      data = tableRow;
    } else if (method === 'POST' && path === '/orders/preorder') {
      const entry = findEntry(state, body.queueEntryId);
      data = createOrder(state, entry, 'PRE_ORDER', body.items || []);
      save = true;
    } else if (method === 'POST' && path === '/orders/table/guest') {
      const entry = findEntry(state, body.queueEntryId);
      data = createOrder(state, entry, 'TABLE_ORDER', body.items || []);
      save = true;
    } else if (method === 'GET' && path.startsWith('/orders/bill/')) {
      const entry = findEntry(state, path.split('/')[3]);
      data = billForEntry(state, entry);
    } else if (method === 'POST' && path.endsWith('/initiate') && path.startsWith('/payments/')) {
      const entry = findEntry(state, body.queueEntryId);
      const bill = billForEntry(state, entry);
      const order = body.orderId ? state.orders.find((item) => item.id === body.orderId) : null;
      const amount = order?.type === 'PRE_ORDER'
        ? Math.round((order.totalIncGst || 0) * (getVenue(state).depositPercent / 100))
        : bill.summary.balanceDue;
      data = { keyId: 'local_static', orderId: `payment_${Date.now()}`, amount, currency: 'INR' };
    } else if (method === 'POST' && path === '/payments/deposit/capture') {
      const order = state.orders.find((item) => item.id === body.orderId) || state.orders.find((item) => item.status === 'PENDING_PAYMENT');
      const entry = order ? findEntry(state, order.queueEntryId) : state.entries.find((item) => item.status === 'WAITING');
      if (!order || !entry) throw badRequest('No pending pre-order payment found.');
      order.status = 'PAID';
      order.updatedAt = nowIso();
      entry.preOrderTotal = order.totalIncGst || 0;
      entry.depositPaid = Math.round((order.totalIncGst || 0) * (getVenue(state).depositPercent / 100));
      entry.updatedAt = nowIso();
      addActivity(state, entry.id, 'DEPOSIT_CAPTURED', 'Deposit captured and pre-order locked.');
      save = true;
      data = { captured: true };
    } else if (method === 'POST' && path === '/payments/final/capture') {
      const entry = state.entries.find((item) => item.status === 'SEATED');
      if (!entry) throw badRequest('No seated entry needs final settlement.');
      entry.finalPaid = billForEntry(state, entry).summary.balanceDue;
      closeEntry(state, entry, 'COMPLETED');
      save = true;
      data = { captured: true };
    } else if (method === 'POST' && path === '/payments/final/settle-offline') {
      const entry = findEntry(state, body.queueEntryId);
      entry.finalPaid = billForEntry(state, entry).summary.balanceDue;
      closeEntry(state, entry, 'COMPLETED');
      save = true;
      data = { settled: true };
    } else if (method === 'POST' && path === '/payments/refund') {
      data = { queued: true };
    } else if (method === 'GET' && path === '/menu/admin/current') {
      data = { categories: getVenue(state).menuCategories };
    } else if (method === 'POST' && path === '/menu/categories') {
      const category = { id: `cat_${state.counters.category++}`, name: body.name || 'New category', sortOrder: 99, items: [] };
      menuCategories.push(category);
      data = category;
    } else if (method === 'POST' && path === '/menu/items') {
      const category = menuCategories.find((item) => item.id === body.categoryId) || menuCategories[0];
      const item = menuItem(`item_${state.counters.item++}`, body.name || 'New item', body.description || '', Number(body.priceExGst || 10000), Number(body.gstPercent || 5), body.isVeg !== false, Boolean(body.isAlcohol), 99);
      item.categoryId = category.id;
      category.items.push(item);
      data = item;
    } else if (path.startsWith('/menu/items/') && method === 'PATCH' && path.endsWith('/toggle')) {
      const item = findMenuItem(path.split('/')[3]);
      item.isAvailable = !item.isAvailable;
      data = item;
    } else if (path.startsWith('/menu/items/') && method === 'DELETE') {
      const itemId = path.split('/')[3];
      menuCategories.forEach((category) => {
        category.items = category.items.filter((item) => item.id !== itemId);
      });
      data = { removed: true };
    } else if (method === 'GET' && path === '/content/admin/current') {
      data = [];
    } else if (method === 'PUT' && path.startsWith('/content/')) {
      data = { saved: true };
    } else if (method === 'POST' && path.startsWith('/party-sessions/join/')) {
      const joinToken = decodeURIComponent(path.split('/')[3]);
      const session = Object.values(state.partySessions).find((item) => item.joinToken === joinToken);
      if (!session) throw notFound('Shared session not found.');
      const participant = {
        id: `participant_${state.counters.participant++}`,
        displayName: body.displayName || 'Guest',
        isHost: false,
        joinedAt: nowIso(),
      };
      session.participants.push(participant);
      session.updatedAt = nowIso();
      save = true;
      data = {
        queueEntryId: session.queueEntryId,
        venueId: VENUE_ID,
        sessionId: session.id,
        guestToken: `guest_${session.queueEntryId}_${participant.id}`,
        participant,
      };
    } else if (path.startsWith('/party-sessions/')) {
      const [, , sessionId, action] = path.split('/');
      const session = state.partySessions[sessionId];
      if (!session) throw notFound('Shared session not found.');
      const entry = findEntry(state, session.queueEntryId);
      if (method === 'GET' && action === 'realtime') {
        data = {
          session: { id: session.id, queueEntryId: session.queueEntryId, queueStatus: entry.status, status: session.status },
          participants: clone(session.participants),
          bucket: clone(session.bucket),
          billSummary: billForEntry(state, entry).summary,
        };
      } else if (method === 'GET' && action === 'bucket') {
        data = clone(session.bucket);
      } else if (method === 'PUT' && action === 'bucket') {
        session.bucket = clone(body.items || []);
        session.updatedAt = nowIso();
        save = true;
        data = clone(session.bucket);
      } else {
        throw notFound('Unsupported shared session route.');
      }
    } else {
      throw notFound('Unsupported route.');
    }

    if (save) {
      resequence(state);
      saveState(state);
    }
    return data;
  }

  const nativeFetch = window.fetch.bind(window);
  window.fetch = async function sunsetFlockFetch(input, init = {}) {
    const requestUrl = typeof input === 'string' ? input : input.url;
    const url = new URL(requestUrl, window.location.origin);

    if (!url.pathname.startsWith(API_PREFIX)) {
      return nativeFetch(input, init);
    }

    const path = url.pathname.slice(API_PREFIX.length) || '/';
    const method = (init.method || 'GET').toUpperCase();
    const body = parseBody(init);

    try {
      const data = await handle(path, method, body);
      return json(data);
    } catch (error) {
      return json({ message: error.message || 'Request failed' }, error.status || 500);
    }
  };
}());
