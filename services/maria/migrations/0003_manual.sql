
CREATE TABLE IF NOT EXISTS iris_manual_sends (
 tenant TEXT NOT NULL REFERENCES tenants(id), id TEXT NOT NULL, channel TEXT NOT NULL, account TEXT NOT NULL, sender TEXT NOT NULL,
 body TEXT NOT NULL, state TEXT NOT NULL CHECK(state IN ('sending','sent','unknown')), created INTEGER NOT NULL, provider_id TEXT,
 PRIMARY KEY(tenant,id)
);
