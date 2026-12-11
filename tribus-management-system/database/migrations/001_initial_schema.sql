BEGIN;

CREATE TABLE IF NOT EXISTS schema_migrations (
    version VARCHAR(100) PRIMARY KEY,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    is_system BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    code VARCHAR(100) NOT NULL UNIQUE,
    module VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS role_permissions (
    role_id UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    permission_id UUID NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
    PRIMARY KEY (role_id, permission_id)
);

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'invited'
        CHECK (status IN ('invited', 'active', 'suspended')),
    must_change_password BOOLEAN NOT NULL DEFAULT TRUE,
    failed_login_attempts INTEGER NOT NULL DEFAULT 0,
    locked_until TIMESTAMPTZ,
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_roles (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id UUID NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
    assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id VARCHAR(100),
    ip_address INET,
    user_agent TEXT,
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
CREATE INDEX IF NOT EXISTS idx_audit_logs_actor ON audit_logs(actor_user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON audit_logs(entity_type, entity_id);

-- System roles
INSERT INTO roles (name, code, description) VALUES
('Super Admin', 'SUPER_ADMIN', 'Full system administration access'),
('HR Officer', 'HR_OFFICER', 'Manages recruitment and employee-related workflows'),
('Communications Officer', 'COMMUNICATIONS_OFFICER', 'Manages company news and communications'),
('Enquiries Officer', 'ENQUIRIES_OFFICER', 'Manages incoming customer enquiries'),
('Management', 'MANAGEMENT', 'Access to management dashboards and reports')
ON CONFLICT (code) DO NOTHING;

-- System permissions
INSERT INTO permissions (name, code, module) VALUES
('View dashboard', 'dashboard.view', 'dashboard'),
('View users', 'users.view', 'users'),
('Manage users', 'users.manage', 'users'),
('View roles', 'roles.view', 'roles'),
('Manage roles', 'roles.manage', 'roles'),
('View enquiries', 'enquiries.view', 'enquiries'),
('Manage enquiries', 'enquiries.manage', 'enquiries'),
('View news', 'news.view', 'news'),
('Manage news', 'news.manage', 'news'),
('Publish news', 'news.publish', 'news'),
('View careers', 'careers.view', 'careers'),
('Manage careers', 'careers.manage', 'careers'),
('View applications', 'applications.view', 'applications'),
('Manage applications', 'applications.manage', 'applications'),
('Download application documents', 'applications.documents.download', 'applications'),
('View reports', 'reports.view', 'reports'),
('Export reports', 'reports.export', 'reports'),
('View audit logs', 'audit_logs.view', 'audit'),
('Manage system settings', 'settings.manage', 'settings')
ON CONFLICT (code) DO NOTHING;

-- Super Admin receives all permissions
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r CROSS JOIN permissions p
WHERE r.code = 'SUPER_ADMIN'
ON CONFLICT DO NOTHING;

-- HR Officer
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.code = 'HR_OFFICER'
AND p.code IN (
    'dashboard.view',
    'careers.view',
    'careers.manage',
    'applications.view',
    'applications.manage',
    'applications.documents.download',
    'reports.view'
)
ON CONFLICT DO NOTHING;

-- Communications Officer
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.code = 'COMMUNICATIONS_OFFICER'
AND p.code IN (
    'dashboard.view',
    'news.view',
    'news.manage',
    'news.publish'
)
ON CONFLICT DO NOTHING;

-- Enquiries Officer
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.code = 'ENQUIRIES_OFFICER'
AND p.code IN (
    'dashboard.view',
    'enquiries.view',
    'enquiries.manage'
)
ON CONFLICT DO NOTHING;

-- Management
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
CROSS JOIN permissions p
WHERE r.code = 'MANAGEMENT'
AND p.code IN (
    'dashboard.view',
    'enquiries.view',
    'news.view',
    'careers.view',
    'applications.view',
    'reports.view',
    'reports.export'
)
ON CONFLICT DO NOTHING;

INSERT INTO schema_migrations (version)
VALUES ('001_initial_schema')
ON CONFLICT (version) DO NOTHING;

COMMIT;
