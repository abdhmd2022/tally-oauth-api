/*
  Warnings:

  - You are about to drop the column `deleted_at` on the `client_scopes` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `companies` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `company_tokens` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `company_users` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `employee_permissions` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `employee_roles` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `employee_user_roles` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `licenses` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `oauth_clients` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `oauth_scopes` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `tokens` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `user_permissions` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `user_roles` table. All the data in the column will be lost.
  - You are about to drop the column `deleted_at` on the `users` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "companies_deleted_at_idx";

-- DropIndex
DROP INDEX "company_tokens_deleted_at_idx";

-- DropIndex
DROP INDEX "company_users_deleted_at_idx";

-- DropIndex
DROP INDEX "employee_permissions_deleted_at_idx";

-- DropIndex
DROP INDEX "employee_roles_deleted_at_idx";

-- DropIndex
DROP INDEX "idx_license_enabled_features";

-- DropIndex
DROP INDEX "idx_license_restrictions";

-- DropIndex
DROP INDEX "licenses_deleted_at_idx";

-- DropIndex
DROP INDEX "oauth_clients_deleted_at_idx";

-- DropIndex
DROP INDEX "tokens_deleted_at_idx";

-- DropIndex
DROP INDEX "user_permissions_deleted_at_idx";

-- DropIndex
DROP INDEX "user_roles_deleted_at_idx";

-- DropIndex
DROP INDEX "users_deleted_at_idx";

-- AlterTable
ALTER TABLE "client_scopes" DROP COLUMN "deleted_at";

-- AlterTable
ALTER TABLE "companies" DROP COLUMN "deleted_at",
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "company_tokens" DROP COLUMN "deleted_at";

-- AlterTable
ALTER TABLE "company_users" DROP COLUMN "deleted_at",
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "employee_permissions" DROP COLUMN "deleted_at";

-- AlterTable
ALTER TABLE "employee_roles" DROP COLUMN "deleted_at";

-- AlterTable
ALTER TABLE "employee_user_roles" DROP COLUMN "deleted_at";

-- AlterTable
ALTER TABLE "licenses" DROP COLUMN "deleted_at",
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "oauth_clients" DROP COLUMN "deleted_at",
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "oauth_scopes" DROP COLUMN "deleted_at";

-- AlterTable
ALTER TABLE "tokens" DROP COLUMN "deleted_at";

-- AlterTable
ALTER TABLE "user_permissions" DROP COLUMN "deleted_at";

-- AlterTable
ALTER TABLE "user_roles" DROP COLUMN "deleted_at";

-- AlterTable
ALTER TABLE "users" DROP COLUMN "deleted_at",
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- CreateIndex
CREATE INDEX "companies_isActive_idx" ON "companies"("isActive");

-- CreateIndex
CREATE INDEX "company_users_isActive_idx" ON "company_users"("isActive");

-- CreateIndex
CREATE INDEX "licenses_isActive_idx" ON "licenses"("isActive");

-- CreateIndex
CREATE INDEX "oauth_clients_isActive_idx" ON "oauth_clients"("isActive");

-- CreateIndex
CREATE INDEX "users_isActive_idx" ON "users"("isActive");
