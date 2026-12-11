BEGIN;

CREATE TABLE IF NOT EXISTS news_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    summary VARCHAR(400) NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(80) NOT NULL DEFAULT 'News',
    cover_image_key VARCHAR(60),
    status VARCHAR(20) NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'published')),
    published_at TIMESTAMPTZ,
    author_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_news_posts_published
    ON news_posts(published_at DESC)
    WHERE status = 'published';
CREATE INDEX IF NOT EXISTS idx_news_posts_status_created
    ON news_posts(status, created_at DESC);

INSERT INTO schema_migrations (version)
VALUES ('003_news_posts')
ON CONFLICT (version) DO NOTHING;

COMMIT;
