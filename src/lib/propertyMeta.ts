// Property type and listing-status options + helpers shared across forms,
// cards, the detail page, and filters.

export const PROPERTY_TYPES = [
  'Office', 'Industrial', 'Flex', 'Land', 'Mixed-Use', 'Retail', 'Medical', 'Executive Office Suites',
];

export const LISTING_STATUSES = [
  'For Lease', 'For Sale', 'For Sublease', '100% Leased', 'Sold',
];

const STATUS_COLORS: Record<string, string> = {
  'For Lease': '#d41f27',
  'For Sale': '#2e7d4f',
  'For Sublease': '#2b6cb0',
  '100% Leased': '#6b7280',
  'Sold': '#3a4a47',
};

export function statusColor(status: string): string {
  return STATUS_COLORS[status] ?? '#3a4a47';
}

// A property's types, falling back to the legacy single property_type field.
export function propertyTypesOf(p: { property_types?: string[] | null; property_type?: string | null }): string[] {
  if (p.property_types && p.property_types.length) return p.property_types;
  return p.property_type ? [p.property_type] : [];
}

export function listingStatusOf(p: { listing_status?: string[] | null }): string[] {
  return p.listing_status ?? [];
}

// ─── Suite listing type ─────────────────────────────────────────────────────
// A suite is quoted as lease (default), sublease, sale, or coworking. Only
// 'sale' changes the numbers: it reads base_rent as price per SF, ignores op.
// exp., and headlines sale_price (falling back to price/SF × SF) instead of
// monthly/annual rent. Sublease and coworking quote rent exactly like lease
// and differ only in how the space is labelled.

export const SUITE_LISTING_TYPES = ['lease', 'sublease', 'sale', 'coworking'] as const;

const SUITE_TYPE_LABELS: Record<string, string> = {
  lease: 'For Lease',
  sublease: 'For Sublease',
  sale: 'For Sale',
  coworking: 'Coworking',
};

const SUITE_TYPE_COLORS: Record<string, string> = {
  lease: '#d41f27',
  sublease: '#2b6cb0',
  sale: '#2e7d4f',
  coworking: '#7a4f1a',
};

export function suiteTypeLabel(s: { listing_type?: string | null }): string {
  return SUITE_TYPE_LABELS[s.listing_type ?? 'lease'] ?? SUITE_TYPE_LABELS.lease;
}

export function suiteTypeColor(s: { listing_type?: string | null }): string {
  return SUITE_TYPE_COLORS[s.listing_type ?? 'lease'] ?? SUITE_TYPE_COLORS.lease;
}

export function isSaleSuite(s: { listing_type?: string | null }): boolean {
  return s.listing_type === 'sale';
}

export function salePriceOf(
  s: { sale_price?: number | null; base_rent?: number | null; sf?: number | null },
): number | null {
  if (s.sale_price != null) return s.sale_price;
  if (s.base_rent != null && s.sf != null) return s.base_rent * s.sf;
  return null;
}

// Quoted lease rents for a suite: full service is base + op. exp. unless quoted
// directly, annual is full service × SF unless overridden (the monthly_rent
// column holds that annual override), and monthly is the annual over 12.
export function suiteRentsOf(
  s: { base_rent?: number | null; op_exp?: number | null; full_svc?: number | null; monthly_rent?: number | null; sf?: number | null },
): { fullSvc: number | null; annual: number | null; monthly: number | null } {
  const fullSvc = s.full_svc ?? (s.base_rent != null && s.op_exp != null ? s.base_rent + s.op_exp : null);
  const annual = s.monthly_rent ?? (fullSvc != null && s.sf != null ? fullSvc * s.sf : null);
  return { fullSvc, annual, monthly: annual != null ? annual / 12 : null };
}

// Suites visible to a given client: suites tagged with client_ids are only
// shown to those clients; untagged suites show to everyone. clientId null
// (admin/broker "All Clients" view) sees everything.
export function suitesForClient<T extends { client_ids?: string[] | null }>(
  suites: T[],
  clientId: string | null,
): T[] {
  if (!clientId) return suites;
  return suites.filter(s => !s.client_ids?.length || s.client_ids.includes(clientId));
}

// Pin/badge color for a property flagged over budget for the client being
// viewed. Overrides the property-type color so it stands out on the map.
export const OVER_BUDGET_COLOR = '#2563eb';

// Pin/badge color for every property when a client has type colors turned off.
export const UNIFORM_PIN_COLOR = '#383b3b';

// A property as one client sees it: only their suites, plus whether it's been
// flagged over budget for them (drawn as a blue pin on the map).
export function forClient<P extends {
  suites?: { client_ids?: string[] | null }[];
  over_budget_client_ids?: string[];
}>(p: P, clientId: string, uniformPins = false): P & { over_budget: boolean } {
  return {
    ...p,
    suites: suitesForClient(p.suites ?? [], clientId),
    over_budget: !uniformPins && (p.over_budget_client_ids ?? []).includes(clientId),
  };
}
