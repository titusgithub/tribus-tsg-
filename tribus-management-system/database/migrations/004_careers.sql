BEGIN;

CREATE TABLE IF NOT EXISTS career_openings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(200) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    department VARCHAR(100) NOT NULL,
    location VARCHAR(150) NOT NULL,
    employment_type VARCHAR(80) NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT NOT NULL,
    application_deadline DATE,
    status VARCHAR(20) NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'published', 'closed')),
    published_at TIMESTAMPTZ,
    author_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_career_openings_public
    ON career_openings(published_at DESC)
    WHERE status = 'published';
CREATE INDEX IF NOT EXISTS idx_career_openings_created
    ON career_openings(created_at DESC);

CREATE TABLE IF NOT EXISTS career_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    opening_id UUID REFERENCES career_openings(id) ON DELETE SET NULL,
    opening_title VARCHAR(200) NOT NULL,
    applicant_name VARCHAR(120) NOT NULL,
    email VARCHAR(254) NOT NULL,
    phone VARCHAR(40),
    message TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'new'
        CHECK (status IN ('new', 'reviewing', 'shortlisted', 'rejected', 'hired')),
    source_ip INET,
    user_agent TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_career_applications_created
    ON career_applications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_career_applications_opening
    ON career_applications(opening_id, created_at DESC);

INSERT INTO schema_migrations (version)
VALUES ('004_careers')
ON CONFLICT (version) DO NOTHING;

COMMIT;
