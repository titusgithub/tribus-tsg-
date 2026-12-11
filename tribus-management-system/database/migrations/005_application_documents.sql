BEGIN;

CREATE TABLE IF NOT EXISTS career_application_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id UUID NOT NULL
        REFERENCES career_applications(id) ON DELETE CASCADE,
    document_type VARCHAR(20) NOT NULL
        CHECK (document_type IN ('resume', 'supporting')),
    storage_key VARCHAR(120) NOT NULL UNIQUE,
    original_name VARCHAR(255) NOT NULL,
    content_type VARCHAR(100) NOT NULL
        CHECK (content_type IN (
            'application/pdf',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        )),
    size_bytes INTEGER NOT NULL CHECK (size_bytes > 0),
    uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_career_application_documents_application
    ON career_application_documents(application_id, uploaded_at);

INSERT INTO schema_migrations (version)
VALUES ('005_application_documents')
ON CONFLICT (version) DO NOTHING;

COMMIT;
