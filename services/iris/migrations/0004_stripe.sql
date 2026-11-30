
CREATE TABLE IF NOT EXISTS iris_stripe_events (
 id TEXT PRIMARY KEY, tenant TEXT NOT NULL REFERENCES tenants(id), received INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS iris_stripe_invoices (
 tenant TEXT NOT NULL REFERENCES tenants(id), id TEXT NOT NULL, period TEXT NOT NULL, amount_cents INTEGER NOT NULL,
 status TEXT NOT NULL, event_created INTEGER NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(tenant,id)
);
