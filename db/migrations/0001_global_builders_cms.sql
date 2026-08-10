CREATE EXTENSION IF NOT EXISTS "pgcrypto";

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'inquiries_status_enum') THEN
    CREATE TYPE "inquiries_status_enum" AS ENUM ('NEW', 'CONTACTED', 'CLOSED');
  END IF;
END
$$;

CREATE TABLE IF NOT EXISTS "admin_users" (
  "id" uuid NOT NULL DEFAULT gen_random_uuid(),
  "email" varchar NOT NULL,
  "password_hash" varchar NOT NULL,
  "display_name" varchar NOT NULL DEFAULT 'Administrator',
  "is_active" boolean NOT NULL DEFAULT true,
  "created_at" timestamptz NOT NULL DEFAULT now(),
  "updated_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "PK_admin_users" PRIMARY KEY ("id"),
  CONSTRAINT "UQ_admin_users_email" UNIQUE ("email")
);

CREATE TABLE IF NOT EXISTS "projects" (
  "id" uuid NOT NULL DEFAULT gen_random_uuid(),
  "slug" varchar NOT NULL,
  "title" varchar NOT NULL,
  "summary" text NOT NULL,
  "body" text,
  "sector" varchar NOT NULL,
  "category" varchar NOT NULL DEFAULT 'Infrastructure',
  "location" varchar NOT NULL,
  "country" varchar NOT NULL,
  "status" varchar NOT NULL DEFAULT 'Completed',
  "year" varchar,
  "client" varchar,
  "completion_date" date,
  "value_label" varchar,
  "scope" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "hero_image_url" varchar,
  "gallery" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "featured" boolean NOT NULL DEFAULT false,
  "published" boolean NOT NULL DEFAULT true,
  "sort_order" integer NOT NULL DEFAULT 0,
  "seo_title" varchar,
  "seo_description" text,
  "created_at" timestamptz NOT NULL DEFAULT now(),
  "updated_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "PK_projects" PRIMARY KEY ("id"),
  CONSTRAINT "UQ_projects_slug" UNIQUE ("slug")
);

CREATE INDEX IF NOT EXISTS "IDX_projects_published_sort"
  ON "projects" ("published", "sort_order");

CREATE TABLE IF NOT EXISTS "services" (
  "id" uuid NOT NULL DEFAULT gen_random_uuid(),
  "slug" varchar NOT NULL,
  "title" varchar NOT NULL,
  "short_description" varchar NOT NULL,
  "description" text NOT NULL,
  "category" varchar NOT NULL DEFAULT 'EPC Delivery',
  "features" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "image_url" varchar,
  "published" boolean NOT NULL DEFAULT true,
  "sort_order" integer NOT NULL DEFAULT 0,
  "seo_title" varchar,
  "seo_description" text,
  "created_at" timestamptz NOT NULL DEFAULT now(),
  "updated_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "PK_services" PRIMARY KEY ("id"),
  CONSTRAINT "UQ_services_slug" UNIQUE ("slug")
);

CREATE INDEX IF NOT EXISTS "IDX_services_published_sort"
  ON "services" ("published", "sort_order");

CREATE TABLE IF NOT EXISTS "pages" (
  "id" uuid NOT NULL DEFAULT gen_random_uuid(),
  "slug" varchar NOT NULL,
  "label" varchar NOT NULL,
  "hero_eyebrow" varchar,
  "hero_title" varchar NOT NULL,
  "hero_intro" text NOT NULL,
  "content" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "seo_title" varchar NOT NULL,
  "seo_description" text NOT NULL,
  "published" boolean NOT NULL DEFAULT true,
  "updated_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "PK_pages" PRIMARY KEY ("id"),
  CONSTRAINT "UQ_pages_slug" UNIQUE ("slug")
);

CREATE TABLE IF NOT EXISTS "site_settings" (
  "id" varchar NOT NULL DEFAULT 'default',
  "site_name" varchar NOT NULL,
  "legal_name" varchar NOT NULL,
  "description" text NOT NULL,
  "phone" varchar NOT NULL,
  "email" varchar NOT NULL,
  "address" varchar NOT NULL,
  "company_profile_url" varchar,
  "logo_url" varchar,
  "footer_logo_url" varchar,
  "default_seo_title" varchar NOT NULL,
  "default_seo_description" text NOT NULL,
  "social_image_url" varchar,
  "social_links" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "navigation" jsonb NOT NULL DEFAULT '[]'::jsonb,
  "updated_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "PK_site_settings" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "assets" (
  "id" uuid NOT NULL DEFAULT gen_random_uuid(),
  "filename" varchar NOT NULL,
  "original_name" varchar NOT NULL,
  "mime_type" varchar NOT NULL,
  "size" bigint NOT NULL,
  "url" varchar NOT NULL,
  "alt_text" varchar NOT NULL DEFAULT '',
  "created_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "PK_assets" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "inquiries" (
  "id" uuid NOT NULL DEFAULT gen_random_uuid(),
  "name" varchar NOT NULL,
  "organization" varchar,
  "email" varchar NOT NULL,
  "phone" varchar,
  "sector" varchar,
  "purpose" varchar,
  "message" text,
  "status" "inquiries_status_enum" NOT NULL DEFAULT 'NEW',
  "source_page" varchar,
  "created_at" timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT "PK_inquiries" PRIMARY KEY ("id")
);
