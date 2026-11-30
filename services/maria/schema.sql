PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS tenants (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 0,
 monthly_limit INTEGER NOT NULL DEFAULT 5000000 CHECK(monthly_limit>=0),
 reply_limit INTEGER NOT NULL DEFAULT 3000 CHECK(reply_limit>=0)
);
CREATE TABLE IF NOT EXISTS channels (
 channel TEXT NOT NULL CHECK(channel IN ('whatsapp','instagram')), account TEXT NOT NULL,
 tenant TEXT NOT NULL REFERENCES tenants(id), enabled INTEGER NOT NULL DEFAULT 0,
 PRIMARY KEY(channel,account)
);
CREATE TABLE IF NOT EXISTS knowledge (
 tenant TEXT NOT NULL REFERENCES tenants(id), id TEXT NOT NULL, title TEXT NOT NULL, answer TEXT NOT NULL,
 active INTEGER NOT NULL DEFAULT 1, PRIMARY KEY(tenant,id)
);
CREATE TABLE IF NOT EXISTS conversations (
 tenant TEXT NOT NULL REFERENCES tenants(id), channel TEXT NOT NULL, account TEXT NOT NULL, sender TEXT NOT NULL,
 mode TEXT NOT NULL DEFAULT 'auto' CHECK(mode IN ('auto','human','optout')), updated INTEGER NOT NULL,
 PRIMARY KEY(tenant,channel,account,sender)
);
CREATE TABLE IF NOT EXISTS events (
 tenant TEXT NOT NULL REFERENCES tenants(id), channel TEXT NOT NULL, account TEXT NOT NULL, id TEXT NOT NULL,
 sender TEXT NOT NULL, body TEXT NOT NULL, received INTEGER NOT NULL, created INTEGER NOT NULL,
 state TEXT NOT NULL DEFAULT 'pending' CHECK(state IN ('pending','processing','sending','sent','handoff','unknown','ignored')),
 reply TEXT, reason TEXT, provider_id TEXT, changed INTEGER NOT NULL,
 PRIMARY KEY(tenant,channel,account,id)
);
CREATE INDEX IF NOT EXISTS events_pending ON events(state,created);
CREATE INDEX IF NOT EXISTS events_history ON events(tenant,channel,account,sender,received);
CREATE TABLE IF NOT EXISTS usage (
 tenant TEXT NOT NULL REFERENCES tenants(id), period TEXT NOT NULL,
 reserved INTEGER NOT NULL DEFAULT 0, input_tokens INTEGER NOT NULL DEFAULT 0, output_tokens INTEGER NOT NULL DEFAULT 0,
 replies INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(tenant,period)
);

CREATE TABLE IF NOT EXISTS iris_crm_outbox (
 tenant TEXT NOT NULL REFERENCES tenants(id), id TEXT NOT NULL, channel TEXT NOT NULL, account TEXT NOT NULL, sender TEXT NOT NULL,
 payload TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','sending','accepted','failed','cancelled')),
 attempts INTEGER NOT NULL DEFAULT 0, next_attempt INTEGER NOT NULL, lead_id TEXT, changed INTEGER NOT NULL,
 PRIMARY KEY(tenant,id), UNIQUE(tenant,channel,account,sender)
);
CREATE INDEX IF NOT EXISTS iris_crm_pending ON iris_crm_outbox(status,next_attempt);
CREATE TABLE IF NOT EXISTS iris_slots (
 tenant TEXT NOT NULL REFERENCES tenants(id), id TEXT NOT NULL, label TEXT NOT NULL, starts INTEGER NOT NULL, ends INTEGER NOT NULL,
 channel TEXT, account TEXT, sender TEXT, booked_at INTEGER, active INTEGER NOT NULL DEFAULT 1,
 PRIMARY KEY(tenant,id), CHECK(ends>starts)
);
CREATE INDEX IF NOT EXISTS iris_slots_start ON iris_slots(tenant,starts);
CREATE TABLE IF NOT EXISTS iris_audit (
 tenant TEXT NOT NULL REFERENCES tenants(id), id TEXT NOT NULL, action TEXT NOT NULL, created INTEGER NOT NULL,
 PRIMARY KEY(tenant,id)
);
CREATE TABLE IF NOT EXISTS iris_billing (
 tenant TEXT NOT NULL REFERENCES tenants(id), period TEXT NOT NULL, amount_cents INTEGER NOT NULL CHECK(amount_cents>=0),
 status TEXT NOT NULL CHECK(status IN ('draft','issued','paid','cancelled')), reference TEXT, updated INTEGER NOT NULL,
 PRIMARY KEY(tenant,period)
);

CREATE TABLE IF NOT EXISTS iris_manual_sends (
 tenant TEXT NOT NULL REFERENCES tenants(id), id TEXT NOT NULL, channel TEXT NOT NULL, account TEXT NOT NULL, sender TEXT NOT NULL,
 body TEXT NOT NULL, state TEXT NOT NULL CHECK(state IN ('sending','sent','unknown')), created INTEGER NOT NULL, provider_id TEXT,
 PRIMARY KEY(tenant,id)
);

CREATE TABLE IF NOT EXISTS iris_stripe_events (
 id TEXT PRIMARY KEY, tenant TEXT NOT NULL REFERENCES tenants(id), received INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS iris_stripe_invoices (
 tenant TEXT NOT NULL REFERENCES tenants(id), id TEXT NOT NULL, period TEXT NOT NULL, amount_cents INTEGER NOT NULL,
 status TEXT NOT NULL, event_created INTEGER NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(tenant,id)
);
