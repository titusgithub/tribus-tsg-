BEGIN;

CREATE TABLE IF NOT EXISTS news_post_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    news_post_id UUID NOT NULL
        REFERENCES news_posts(id) ON DELETE CASCADE,
    image_key VARCHAR(60) NOT NULL,
    position SMALLINT NOT NULL CHECK (position BETWEEN 0 AND 9),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (news_post_id, image_key),
    UNIQUE (news_post_id, position)
);

CREATE INDEX IF NOT EXISTS idx_news_post_images_post_position
    ON news_post_images(news_post_id, position);

INSERT INTO schema_migrations (version)
VALUES ('007_news_post_images')
ON CONFLICT (version) DO NOTHING;

COMMIT;
