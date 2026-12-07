export interface Property {
  id: string;
  name: string;
  address: string;
  description: string | null;
  hero_image_url: string | null;
  property_type: string;
  property_types?: string[] | null;
  listing_status?: string[] | null;
  market: string;
  total_sf: number | null;
  broker_name: string;
  broker_photo_url: string | null;
  lat: number | null;
  lng: number | null;
  year_built: number | null;
  parking_ratio: string | null;
  op_exp: number | null;
  walk_score: number | null;
  property_notes: string | null;
  sublabel: string | null;
  brochure_url: string | null;
  target_sf: number | null;
  max_contiguous_sf: number | null;
  broker_notes: string[] | null;
  scores: { pedestrian: number; cycling: number; car: number; transit: number } | null;
  client: string | null;
  client_id: string | null;
  client_ids?: string[];
  // Clients this property is flagged over budget for (property_clients.over_budget).
  over_budget_client_ids?: string[];
  // Set when viewing as a client: this property is over budget for them.
  over_budget?: boolean;
  slug: string;
  created_at: string;
  // Maintained by DB triggers (migration 27) on property and suite writes.
  updated_at?: string;
  suites?: Suite[];
  brokers?: Broker[];
}

export type SuiteListingType = 'lease' | 'sublease' | 'sale' | 'coworking';

export interface Suite {
  id: string;
  property_id: string;
  suite_name: string;
  // 'lease' (default) quotes rent; 'sale' quotes price/SF + sale price and
  // hides op. exp. Missing/null is treated as 'lease'.
  listing_type?: SuiteListingType | null;
  sale_price?: number | null; // optional override for base_rent × sf
  sf: number | null;
  base_rent: number | null;
  op_exp: number | null;
  full_svc: number | null;
  monthly_rent: number | null;
  available: string | null;
  tour_url: string | null;
  notes: string | null;
  display_order: number;
  client_ids?: string[] | null; // empty/null = visible to all assigned clients
}

export interface Broker {
  id: string;
  name: string;
  title: string | null;
  phone: string | null;
  email: string | null;
  photo_url: string | null;
  display_order: number;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string | null;
  website: string | null;
  logo_url: string | null;
  office_address: string | null;
  office_lat: number | null;
  office_lng: number | null;
  // false = every map pin one color, no over-budget blue, no legend.
  color_pins_by_type?: boolean;
  created_at: string;
  brokers?: Broker[];
  lead_broker_id?: string | null;
  property_count?: number;
}

export interface Note {
  id: string;
  user_id: string;
  property_id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export type UserRole = 'admin' | 'broker' | 'client';

export interface Profile {
  id: string;
  role: UserRole;
  broker_id: string | null;
  client_id: string | null;
  created_at: string;
}
