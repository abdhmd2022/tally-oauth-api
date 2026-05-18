CREATE EXTENSION IF NOT EXISTS citext;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- CreateEnum
CREATE TYPE "UserType" AS ENUM ('CUSTOMER', 'EMPLOYEE', 'ADMIN');

-- CreateEnum
CREATE TYPE "TokenType" AS ENUM (
    'ACCESS',
    'REFRESH',
    'RESET_PASSWORD',
    'VERIFY_EMAIL'
);

-- CreateEnum
CREATE TYPE "EmployeeResource" AS ENUM (
    'OAUTH_CLIENTS',
    'OAUTH_SCOPES',
    'CLIENT_SCOPES',
    'USERS',
    'EMPLOYEE_ROLES',
    'EMPLOYEE_PERMISSIONS',
    'LICENSES',
    'COMPANIES',
    'USER_ROLES',
    'USER_PERMISSIONS',
    'COMPANY_USERS',
    'TOKENS',
    'COMPANY_TOKENS'
);

-- CreateEnum
CREATE TYPE "UserResource" AS ENUM (
    'OAUTH_SCOPES',
    'CLIENT_SCOPES',
    'USERS',
    'EMPLOYEE_ROLES',
    'EMPLOYEE_PERMISSIONS',
    'LICENSES',
    'COMPANIES',
    'USER_ROLES',
    'USER_PERMISSIONS',
    'COMPANY_USERS',
    'TOKENS',
    'COMPANY_TOKENS'
);

-- CreateEnum
CREATE TYPE "ResourceAction" AS ENUM ('CREATE', 'READ', 'UPDATE', 'DELETE', 'EXECUTE');

-- CreateTable
CREATE TABLE "oauth_clients" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "client_secret" TEXT NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "grant_types" VARCHAR(100) [] DEFAULT ARRAY ['authorization_code', 'refresh_token'] :: VARCHAR(100) [],
    "token_expiry" INTEGER NOT NULL DEFAULT 3600,
    "refresh_token_expiry" INTEGER NOT NULL DEFAULT 604800,
    "rate_limit" INTEGER NOT NULL DEFAULT 1000,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    CONSTRAINT "oauth_clients_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "oauth_redirect_uris" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "client_id" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "uri" VARCHAR(2048) NOT NULL,
    CONSTRAINT "oauth_redirect_uris_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "oauth_scopes" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" CITEXT NOT NULL,
    "display_name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    CONSTRAINT "oauth_scopes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "client_scopes" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "client_id" UUID NOT NULL,
    "scope_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    CONSTRAINT "client_scopes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "email" CITEXT NOT NULL,
    "type" "UserType" NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "first_name" VARCHAR(100) NOT NULL,
    "last_name" VARCHAR(100) NOT NULL,
    "avatar" VARCHAR(2048),
    "phone" VARCHAR(20),
    "is_email_verified" BOOLEAN NOT NULL DEFAULT false,
    "email_verified_at" TIMESTAMPTZ(3),
    "password_changed_at" TIMESTAMPTZ(3),
    "last_login_at" TIMESTAMPTZ(3),
    "last_login_ip" INET,
    "created_by" UUID,
    "assigned_to" UUID,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE INDEX idx_users_active ON users(id)
WHERE
    deleted_at IS NULL;

ALTER TABLE
    users
ADD
    CONSTRAINT chk_first_name_length CHECK (char_length(first_name) >= 2);

-- CreateTable
CREATE TABLE "employee_roles" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" CITEXT NOT NULL,
    "is_super" BOOLEAN NOT NULL DEFAULT false,
    "description" TEXT,
    "is_system" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    CONSTRAINT "employee_roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "employee_user_roles" (
    "user_id" UUID NOT NULL,
    "role_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    CONSTRAINT "employee_user_roles_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "employee_permissions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" CITEXT NOT NULL,
    "display_name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "resource" "EmployeeResource" NOT NULL,
    "action" "ResourceAction" NOT NULL,
    "group" VARCHAR(100),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    CONSTRAINT "employee_permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "employee_role_permissions" (
    "role_id" UUID NOT NULL,
    "permission_id" UUID NOT NULL,
    CONSTRAINT "employee_role_permissions_pkey" PRIMARY KEY ("role_id", "permission_id")
);

-- CreateTable
CREATE TABLE "licenses" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" VARCHAR(100) NOT NULL,
    "client_id" UUID NOT NULL,
    "created_by" UUID NOT NULL,
    "assigned_to" UUID,
    "admin_id" UUID NOT NULL,
    "is_suspended" BOOLEAN NOT NULL DEFAULT false,
    "suspended_at" TIMESTAMP(3),
    "suspended_reason" TEXT,
    "valid_until" TIMESTAMPTZ(3) NOT NULL,
    "auto_renew" BOOLEAN NOT NULL DEFAULT false,
    "renewal_date" TIMESTAMPTZ(3),
    "schema_name" VARCHAR(50) NOT NULL,
    "restrictions" JSONB NOT NULL DEFAULT '{"maxUsers":1, "maxCompanies":2}',
    "enabled_features" VARCHAR(100) [] DEFAULT ARRAY [] :: VARCHAR(100) [],
    "custom_features" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    CONSTRAINT "licenses_pkey" PRIMARY KEY ("id")
);

CREATE INDEX idx_licenses_active ON licenses(id)
WHERE
    deleted_at IS NULL;

CREATE INDEX idx_license_restrictions ON licenses USING GIN (restrictions);

CREATE INDEX idx_license_enabled_features ON licenses USING GIN (enabled_features);

-- CreateTable
CREATE TABLE "companies" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "license_id" UUID NOT NULL,
    "name" CITEXT NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    CONSTRAINT "companies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_roles" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "company_id" UUID NOT NULL,
    "name" CITEXT NOT NULL,
    "is_super" BOOLEAN NOT NULL DEFAULT false,
    "description" TEXT,
    "is_system" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    CONSTRAINT "user_roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_permissions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" CITEXT NOT NULL,
    "display_name" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "resource" "UserResource" NOT NULL,
    "action" "ResourceAction" NOT NULL,
    "group" VARCHAR(100),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    CONSTRAINT "user_permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_role_permissions" (
    "role_id" UUID NOT NULL,
    "permission_id" UUID NOT NULL,
    CONSTRAINT "user_role_permissions_pkey" PRIMARY KEY ("role_id", "permission_id")
);

-- CreateTable
CREATE TABLE "company_users" (
    "company_id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "role_id" UUID NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "last_login_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3)
);

-- CreateTable
CREATE TABLE "tokens" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "type" "TokenType" NOT NULL,
    "token_hash" CHAR(64) NOT NULL,
    "expires_at" TIMESTAMPTZ(3) NOT NULL,
    "is_revoked" BOOLEAN NOT NULL DEFAULT false,
    "revoked_reason" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    "ip_address" INET,
    "user_agent" TEXT,
    CONSTRAINT "tokens_pkey" PRIMARY KEY ("id")
);

CREATE INDEX idx_tokens_valid ON tokens(user_id, type)
WHERE
    is_revoked = false
    AND deleted_at IS NULL;

ALTER TABLE
    tokens
ADD
    CONSTRAINT chk_token_expiry CHECK (expires_at > created_at);

-- CreateTable
CREATE TABLE "company_tokens" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "company_id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "type" "TokenType" NOT NULL,
    "token_hash" CHAR(64) NOT NULL,
    "expires_at" TIMESTAMPTZ(3) NOT NULL,
    "is_revoked" BOOLEAN NOT NULL DEFAULT false,
    "revoked_reason" TEXT,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,
    "deleted_at" TIMESTAMPTZ(3),
    "ip_address" INET,
    "user_agent" TEXT,
    CONSTRAINT "company_tokens_pkey" PRIMARY KEY ("id")
);

CREATE INDEX idx_company_tokens_valid ON company_tokens(user_id, type)
WHERE
    is_revoked = false
    AND deleted_at IS NULL;

ALTER TABLE
    company_tokens
ADD
    CONSTRAINT chk_company_token_expiry CHECK (expires_at > created_at);

-- CreateTable
CREATE TABLE "user_sessions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "token_id" UUID,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_activity_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expires_at" TIMESTAMPTZ(3) NOT NULL,
    "ended_at" TIMESTAMPTZ(3),
    "end_reason" TEXT,
    "ip_address" INET,
    "user_agent" TEXT,
    "device_name" TEXT,
    CONSTRAINT "user_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "oauth_clients_name_key" ON "oauth_clients"("name");

-- CreateIndex
CREATE INDEX "oauth_clients_created_at_idx" ON "oauth_clients"("created_at");

-- CreateIndex
CREATE INDEX "oauth_clients_deleted_at_idx" ON "oauth_clients"("deleted_at");

-- CreateIndex
CREATE UNIQUE INDEX "oauth_redirect_uris_client_id_uri_key" ON "oauth_redirect_uris"("client_id", "uri");

-- CreateIndex
CREATE UNIQUE INDEX "oauth_redirect_uris_client_id_name_key" ON "oauth_redirect_uris"("client_id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "oauth_scopes_name_key" ON "oauth_scopes"("name");

-- CreateIndex
CREATE INDEX "oauth_scopes_name_idx" ON "oauth_scopes"("name");

-- CreateIndex
CREATE INDEX "client_scopes_client_id_idx" ON "client_scopes"("client_id");

-- CreateIndex
CREATE INDEX "client_scopes_scope_id_idx" ON "client_scopes"("scope_id");

-- CreateIndex
CREATE UNIQUE INDEX "client_scopes_client_id_scope_id_key" ON "client_scopes"("client_id", "scope_id");

-- CreateIndex
CREATE INDEX "users_type_email_idx" ON "users"("type", "email");

-- CreateIndex
CREATE INDEX "users_email_idx" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_deleted_at_idx" ON "users"("deleted_at");

-- CreateIndex
CREATE INDEX "users_created_at_idx" ON "users"("created_at");

-- CreateIndex
CREATE INDEX "users_last_login_at_idx" ON "users"("last_login_at");

-- CreateIndex
CREATE UNIQUE INDEX "users_type_email_key" ON "users"("type", "email");

-- CreateIndex
CREATE UNIQUE INDEX "employee_roles_name_key" ON "employee_roles"("name");

-- CreateIndex
CREATE INDEX "employee_roles_created_at_idx" ON "employee_roles"("created_at");

-- CreateIndex
CREATE INDEX "employee_roles_deleted_at_idx" ON "employee_roles"("deleted_at");

-- CreateIndex
CREATE INDEX "employee_user_roles_role_id_idx" ON "employee_user_roles"("role_id");

-- CreateIndex
CREATE UNIQUE INDEX "employee_permissions_name_key" ON "employee_permissions"("name");

-- CreateIndex
CREATE INDEX "employee_permissions_resource_action_idx" ON "employee_permissions"("resource", "action");

-- CreateIndex
CREATE INDEX "employee_permissions_group_idx" ON "employee_permissions"("group");

-- CreateIndex
CREATE INDEX "employee_permissions_deleted_at_idx" ON "employee_permissions"("deleted_at");

-- CreateIndex
CREATE INDEX "employee_role_permissions_permission_id_idx" ON "employee_role_permissions"("permission_id");

-- CreateIndex
CREATE UNIQUE INDEX "licenses_name_key" ON "licenses"("name");

-- CreateIndex
CREATE UNIQUE INDEX "licenses_schema_name_key" ON "licenses"("schema_name");

-- CreateIndex
CREATE INDEX "licenses_created_by_idx" ON "licenses"("created_by");

-- CreateIndex
CREATE INDEX "licenses_valid_until_idx" ON "licenses"("valid_until");

-- CreateIndex
CREATE INDEX "licenses_created_at_idx" ON "licenses"("created_at");

-- CreateIndex
CREATE INDEX "licenses_deleted_at_idx" ON "licenses"("deleted_at");

-- CreateIndex
CREATE INDEX "companies_license_id_idx" ON "companies"("license_id");

-- CreateIndex
CREATE INDEX "companies_created_at_idx" ON "companies"("created_at");

-- CreateIndex
CREATE INDEX "companies_deleted_at_idx" ON "companies"("deleted_at");

-- CreateIndex
CREATE UNIQUE INDEX "companies_license_id_name_key" ON "companies"("license_id", "name");

-- CreateIndex
CREATE INDEX "user_roles_company_id_idx" ON "user_roles"("company_id");

-- CreateIndex
CREATE INDEX "user_roles_deleted_at_idx" ON "user_roles"("deleted_at");

-- CreateIndex
CREATE UNIQUE INDEX "user_roles_company_id_name_key" ON "user_roles"("company_id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "user_permissions_name_key" ON "user_permissions"("name");

-- CreateIndex
CREATE INDEX "user_permissions_resource_action_idx" ON "user_permissions"("resource", "action");

-- CreateIndex
CREATE INDEX "user_permissions_deleted_at_idx" ON "user_permissions"("deleted_at");

-- CreateIndex
CREATE INDEX "user_role_permissions_permission_id_idx" ON "user_role_permissions"("permission_id");

-- CreateIndex
CREATE INDEX "company_users_user_id_idx" ON "company_users"("user_id");

-- CreateIndex
CREATE INDEX "company_users_role_id_idx" ON "company_users"("role_id");

-- CreateIndex
CREATE INDEX "company_users_user_id_role_id_idx" ON "company_users"("user_id", "role_id");

-- CreateIndex
CREATE INDEX "company_users_created_at_idx" ON "company_users"("created_at");

-- CreateIndex
CREATE INDEX "company_users_deleted_at_idx" ON "company_users"("deleted_at");

-- CreateIndex
CREATE UNIQUE INDEX "company_users_company_id_user_id_key" ON "company_users"("company_id", "user_id");

-- CreateIndex
CREATE UNIQUE INDEX "tokens_token_hash_key" ON "tokens"("token_hash");

-- CreateIndex
CREATE INDEX "tokens_user_id_type_is_revoked_expires_at_idx" ON "tokens"("user_id", "type", "is_revoked", "expires_at");

-- CreateIndex
CREATE INDEX "tokens_token_hash_idx" ON "tokens"("token_hash");

-- CreateIndex
CREATE INDEX "tokens_expires_at_is_revoked_idx" ON "tokens"("expires_at", "is_revoked");

-- CreateIndex
CREATE INDEX "tokens_is_revoked_idx" ON "tokens"("is_revoked");

-- CreateIndex
CREATE INDEX "tokens_created_at_idx" ON "tokens"("created_at");

-- CreateIndex
CREATE INDEX "tokens_deleted_at_idx" ON "tokens"("deleted_at");

-- CreateIndex
CREATE UNIQUE INDEX "company_tokens_token_hash_key" ON "company_tokens"("token_hash");

-- CreateIndex
CREATE INDEX "company_tokens_user_id_type_is_revoked_expires_at_idx" ON "company_tokens"("user_id", "type", "is_revoked", "expires_at");

-- CreateIndex
CREATE INDEX "company_tokens_token_hash_idx" ON "company_tokens"("token_hash");

-- CreateIndex
CREATE INDEX "company_tokens_expires_at_is_revoked_idx" ON "company_tokens"("expires_at", "is_revoked");

-- CreateIndex
CREATE INDEX "company_tokens_is_revoked_idx" ON "company_tokens"("is_revoked");

-- CreateIndex
CREATE INDEX "company_tokens_created_at_idx" ON "company_tokens"("created_at");

-- CreateIndex
CREATE INDEX "company_tokens_deleted_at_idx" ON "company_tokens"("deleted_at");

-- CreateIndex
CREATE INDEX "user_sessions_user_id_expires_at_idx" ON "user_sessions"("user_id", "expires_at");

-- CreateIndex
CREATE INDEX "user_sessions_created_at_idx" ON "user_sessions"("created_at");

-- CreateIndex
CREATE INDEX "user_sessions_ended_at_idx" ON "user_sessions"("ended_at");

-- AddForeignKey
ALTER TABLE
    "oauth_redirect_uris"
ADD
    CONSTRAINT "oauth_redirect_uris_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "oauth_clients"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "client_scopes"
ADD
    CONSTRAINT "client_scopes_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "oauth_clients"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "client_scopes"
ADD
    CONSTRAINT "client_scopes_scope_id_fkey" FOREIGN KEY ("scope_id") REFERENCES "oauth_scopes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "users"
ADD
    CONSTRAINT "users_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE
SET
    NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "users"
ADD
    CONSTRAINT "users_assigned_to_fkey" FOREIGN KEY ("assigned_to") REFERENCES "users"("id") ON DELETE
SET
    NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "employee_user_roles"
ADD
    CONSTRAINT "employee_user_roles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "employee_user_roles"
ADD
    CONSTRAINT "employee_user_roles_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "employee_roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "employee_role_permissions"
ADD
    CONSTRAINT "employee_role_permissions_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "employee_roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "employee_role_permissions"
ADD
    CONSTRAINT "employee_role_permissions_permission_id_fkey" FOREIGN KEY ("permission_id") REFERENCES "employee_permissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "licenses"
ADD
    CONSTRAINT "licenses_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "licenses"
ADD
    CONSTRAINT "licenses_assigned_to_fkey" FOREIGN KEY ("assigned_to") REFERENCES "users"("id") ON DELETE
SET
    NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "licenses"
ADD
    CONSTRAINT "licenses_admin_id_fkey" FOREIGN KEY ("admin_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "licenses"
ADD
    CONSTRAINT "licenses_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "oauth_clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "companies"
ADD
    CONSTRAINT "companies_license_id_fkey" FOREIGN KEY ("license_id") REFERENCES "licenses"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "user_role_permissions"
ADD
    CONSTRAINT "user_role_permissions_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "user_roles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "user_role_permissions"
ADD
    CONSTRAINT "user_role_permissions_permission_id_fkey" FOREIGN KEY ("permission_id") REFERENCES "user_permissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "company_users"
ADD
    CONSTRAINT "company_users_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "company_users"
ADD
    CONSTRAINT "company_users_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "company_users"
ADD
    CONSTRAINT "company_users_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "user_roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "tokens"
ADD
    CONSTRAINT "tokens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "company_tokens"
ADD
    CONSTRAINT "company_tokens_company_id_user_id_fkey" FOREIGN KEY ("company_id", "user_id") REFERENCES "company_users"("company_id", "user_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "user_sessions"
ADD
    CONSTRAINT "user_sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE
    "user_sessions"
ADD
    CONSTRAINT "user_sessions_token_id_fkey" FOREIGN KEY ("token_id") REFERENCES "tokens"("id") ON DELETE CASCADE ON UPDATE CASCADE;