-- Per-client map pin coloring.
--
-- On (default): pins are colored by property type, and properties flagged
-- over budget for the client (property_clients.over_budget) are drawn blue.
-- Off: every pin is one color, nothing is drawn blue, and the legend is
-- hidden. Set from the client's Edit Client form.
ALTER TABLE clients ADD COLUMN IF NOT EXISTS color_pins_by_type boolean NOT NULL DEFAULT true;
