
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
