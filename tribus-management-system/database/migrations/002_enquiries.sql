BEGIN;

CREATE TABLE IF NOT EXISTS enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(254) NOT NULL,
    phone VARCHAR(40),
    service VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'new'
        CHECK (status IN ('new', 'in_review', 'resolved')),
    source_ip INET,
    user_agent TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_created_at
    ON enquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_status_created_at
    ON enquiries(status, created_at DESC);

INSERT INTO schema_migrations (version)
VALUES ('002_enquiries')
ON CONFLICT (version) DO NOTHING;

COMMIT;
