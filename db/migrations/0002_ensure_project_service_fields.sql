ALTER TABLE "projects"
  ADD COLUMN IF NOT EXISTS "category" varchar NOT NULL DEFAULT 'Infrastructure';

ALTER TABLE "projects"
  ADD COLUMN IF NOT EXISTS "completion_date" date;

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
