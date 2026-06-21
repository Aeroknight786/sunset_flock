import { ACTIVE_VENUE_KEY, STAFF_AUTH_KEY } from './constants.js';

export const DEFAULT_THEME_KEY = 'default';
const APP_BASE_PATH = window.location.pathname.startsWith('/sunset_flock') ? '/sunset_flock' : '';

function withAppBasePath(path) {
  if (!APP_BASE_PATH || !path.startsWith('/')) return path;
  if (path.startsWith(APP_BASE_PATH)) return path;
  return `${APP_BASE_PATH}${path}`;
}

function stripAppBasePath(pathname = window.location.pathname) {
  return APP_BASE_PATH && pathname.startsWith(APP_BASE_PATH)
    ? pathname.slice(APP_BASE_PATH.length) || '/'
    : pathname;
}

export const THEME_PRESETS = {
  default: {
    stylesheet: '',
    fonts: '',
    themeColor: '#141210',
    title: 'Flock',
  },
};

function readVenueSection(venue, sectionKey) {
  return venue?.config?.[sectionKey] || venue?.[sectionKey] || null;
}

export function formatQueueSeatingPreference(preference) {
  switch (preference) {
    case 'INDOOR':
      return 'Indoor';
    case 'OUTDOOR':
      return 'Outdoor';
    case 'FIRST_AVAILABLE':
    default:
      return 'First available';
  }
}

const DEFAULT_VENUE_OPS_CONFIG = {
  queueDispatchMode: 'AUTO_TABLE',
  tableSourceMode: 'MANUAL',
  joinConfirmationMode: 'WHATSAPP',
  readyNotificationChannels: ['WHATSAPP'],
  readyReminderEnabled: false,
  readyReminderOffsetMin: 1,
  expiryNotificationEnabled: false,
  guestWaitFormula: 'LEGACY_TURN_HEURISTIC',
  waitEstimateDecayEnabled: true,
  waitEstimateBaseMin: 3,
  waitEstimateStepMin: 5,
  waitEstimateMaxMin: 30,
  contentMode: 'DEFAULT',
  arrivalCompletionMode: 'TABLE_ASSIGN',
  postWindowHandlingMode: 'AUTO_NO_SHOW',
};

export function resolveVenueOpsConfig(venue) {
  const rawOpsConfig = readVenueSection(venue, 'opsConfig') || {};
  const mergedOpsConfig = {
    ...DEFAULT_VENUE_OPS_CONFIG,
    ...rawOpsConfig,
    readyNotificationChannels: Array.isArray(rawOpsConfig.readyNotificationChannels) && rawOpsConfig.readyNotificationChannels.length
      ? rawOpsConfig.readyNotificationChannels
      : DEFAULT_VENUE_OPS_CONFIG.readyNotificationChannels,
  };
  return {
    ...mergedOpsConfig,
    waitEstimateMaxMin: Math.max(mergedOpsConfig.waitEstimateBaseMin, mergedOpsConfig.waitEstimateMaxMin),
  };
}

export function resolveThemePreset(themeKey = DEFAULT_THEME_KEY) {
  return THEME_PRESETS[themeKey] || THEME_PRESETS.default;
}

export function getRouteVenueSlug(pathname = window.location.pathname) {
  pathname = stripAppBasePath(pathname);
  const segments = pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  if (segments[0] === 'v' && segments[1]) {
    return segments[1];
  }
  return null;
}

export function setActiveVenueSlug(slug, storage = sessionStorage) {
  if (!slug) return;
  storage.setItem(ACTIVE_VENUE_KEY, slug);
}

export function getStoredActiveVenueSlug(storage = sessionStorage) {
  return storage.getItem(ACTIVE_VENUE_KEY);
}

export function clearActiveVenueSlug(storage = sessionStorage) {
  storage.removeItem(ACTIVE_VENUE_KEY);
}

export function getVenueSlugFromStaffAuth(storage = localStorage) {
  try {
    const auth = JSON.parse(storage.getItem(STAFF_AUTH_KEY) || 'null');
    return auth?.venueSlug || null;
  } catch (_error) {
    return null;
  }
}

export function resolveLegacyVenueSlug(pathname = window.location.pathname) {
  return getRouteVenueSlug(pathname) || getVenueSlugFromStaffAuth() || getStoredActiveVenueSlug() || null;
}

export function resolveVenueThemeKey(venue) {
  return readVenueSection(venue, 'brandConfig')?.themeKey || DEFAULT_THEME_KEY;
}

export function resolveVenueDisplayName(venue) {
  return readVenueSection(venue, 'brandConfig')?.displayName || venue?.name || 'Venue';
}

export function isVenueFeatureEnabled(venue, featureKey) {
  return Boolean(readVenueSection(venue, 'featureConfig')?.[featureKey]);
}

export function isVenueGuestAccessEnabled(venue) {
  const featureConfig = readVenueSection(venue, 'featureConfig') || {};
  return featureConfig.guestAccess !== false;
}

export function isQueueOnlyGuestExperience(venue) {
  return isVenueFeatureEnabled(venue, 'guestQueue')
    && !isVenueFeatureEnabled(venue, 'preOrder')
    && !isVenueFeatureEnabled(venue, 'partyShare')
    && !isVenueFeatureEnabled(venue, 'seatedOrdering')
    && !isVenueFeatureEnabled(venue, 'finalPayment');
}

export function shouldShowVenueDepositPolicy(venue) {
  return isVenueFeatureEnabled(venue, 'preOrder') || isVenueFeatureEnabled(venue, 'finalPayment');
}

export function shouldLoadVenueBills(venue) {
  return isVenueFeatureEnabled(venue, 'preOrder')
    || isVenueFeatureEnabled(venue, 'seatedOrdering')
    || isVenueFeatureEnabled(venue, 'finalPayment');
}

export function isManualDispatchVenue(venue) {
  return resolveVenueOpsConfig(venue).queueDispatchMode === 'MANUAL_NOTIFY';
}

export function isWaitlistOnlyVenue(venue) {
  const opsConfig = resolveVenueOpsConfig(venue);
  return opsConfig.tableSourceMode === 'DISABLED' || opsConfig.arrivalCompletionMode === 'QUEUE_COMPLETE';
}

export function getGuestJourneyStepLabels(venue) {
  return isQueueOnlyGuestExperience(venue) || isWaitlistOnlyVenue(venue)
    ? ['Join', 'Wait', 'Called']
    : ['Queue', 'Pre-order', 'Seated', 'Pay'];
}

export function getVenueGuestSurfaceFlags(venue) {
  return {
    queueOnlyGuestExperience: isQueueOnlyGuestExperience(venue),
    waitlistOnlyVenue: isWaitlistOnlyVenue(venue),
    manualDispatchMode: isManualDispatchVenue(venue),
    showPreOrderCta: isVenueFeatureEnabled(venue, 'preOrder'),
    showInviteAction: isVenueFeatureEnabled(venue, 'partyShare'),
    showTableOrdering: isVenueFeatureEnabled(venue, 'seatedOrdering'),
    showFinalPayment: isVenueFeatureEnabled(venue, 'finalPayment'),
    showBillingSignals: shouldLoadVenueBills(venue),
  };
}

export function getVenueStaffSurfaceFlags(venue) {
  const waitlistOnlyVenue = isWaitlistOnlyVenue(venue);
  return {
    queueOnlyGuestExperience: isQueueOnlyGuestExperience(venue),
    waitlistOnlyVenue,
    manualDispatchMode: isManualDispatchVenue(venue),
    showNotifyAction: isManualDispatchVenue(venue),
    showFlowLog: isVenueFeatureEnabled(venue, 'flowLog'),
    showRefundTool: isVenueFeatureEnabled(venue, 'refunds'),
    showOfflineSettleTool: isVenueFeatureEnabled(venue, 'offlineSettle'),
    showBulkClearTool: isVenueFeatureEnabled(venue, 'bulkClear'),
    showDepositControls: shouldShowVenueDepositPolicy(venue),
    showBillingSignals: shouldLoadVenueBills(venue),
    showTablesSurface: !waitlistOnlyVenue,
    showSeatSurface: !waitlistOnlyVenue,
    showSeatedSurface: !waitlistOnlyVenue,
  };
}

export function buildVenuePath(slug) {
  return withAppBasePath(`/v/${slug}`);
}

export function buildGuestEntryPath(slug, entryId) {
  return withAppBasePath(`/v/${slug}/e/${entryId}`);
}

export function buildGuestPreorderPath(slug, entryId) {
  return `${buildGuestEntryPath(slug, entryId)}/preorder`;
}

export function buildGuestSessionJoinPath(slug, joinToken) {
  return withAppBasePath(`/v/${slug}/session/${encodeURIComponent(joinToken)}`);
}

export function buildStaffLoginPath(slug) {
  return withAppBasePath(`/v/${slug}/staff/login`);
}

export function buildStaffDashboardPath(slug) {
  return withAppBasePath(`/v/${slug}/staff/dashboard`);
}

export function buildAdminLoginPath(slug) {
  return withAppBasePath(`/v/${slug}/admin/login`);
}

export function buildAdminDashboardPath(slug) {
  return withAppBasePath(`/v/${slug}/admin/dashboard`);
}
