import { join } from 'node:path';
import { hash } from 'bcryptjs';
import { config } from 'dotenv';
import { Pool, type PoolClient } from 'pg';
import { fallbackSiteData } from '../src/lib/site-data';

config({ path: join(process.cwd(), '.env.local') });
config({ path: join(process.cwd(), '.env') });

const connectionString =
  process.env.MIGRATION_DATABASE_URL ?? process.env.DATABASE_URL;
if (!connectionString) throw new Error('Set MIGRATION_DATABASE_URL or DATABASE_URL.');

const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@globalbuilders.ae';
const adminPassword = process.env.ADMIN_PASSWORD ?? '';
if (!adminPassword) throw new Error('Set ADMIN_PASSWORD before seeding.');

const pool = new Pool({
  connectionString,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
  max: 1,
});

async function seedProject(client: PoolClient, project: (typeof fallbackSiteData.projects)[number]) {
  await client.query(
    `INSERT INTO "projects" (
      "slug", "title", "summary", "body", "sector", "category", "location", "country", "status", "year", "client",
      "completion_date", "value_label", "scope", "hero_image_url", "gallery", "featured", "published", "sort_order", "seo_title", "seo_description"
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21)
    ON CONFLICT ("slug") DO NOTHING`,
    [
      project.slug, project.title, project.summary, project.body, project.sector,
      project.category, project.location, project.country, project.status, project.year,
      project.client, project.completionDate, project.valueLabel, JSON.stringify(project.scope),
      project.heroImageUrl, JSON.stringify(project.gallery), project.featured, project.published,
      project.sortOrder, project.seoTitle, project.seoDescription,
    ],
  );
}

async function seedService(client: PoolClient, service: (typeof fallbackSiteData.services)[number]) {
  await client.query(
    `INSERT INTO "services" (
      "slug", "title", "short_description", "description", "category", "features", "image_url", "published", "sort_order", "seo_title", "seo_description"
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
    ON CONFLICT ("slug") DO NOTHING`,
    [
      service.slug, service.title, service.shortDescription, service.description,
      service.category, JSON.stringify(service.features), service.imageUrl,
      service.published, service.sortOrder, service.seoTitle, service.seoDescription,
    ],
  );
}

async function seed() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const passwordHash = await hash(adminPassword, 12);
    await client.query(
      `INSERT INTO "admin_users" ("email", "password_hash", "display_name", "is_active")
       VALUES ($1, $2, 'Administrator', true)
       ON CONFLICT ("email") DO UPDATE SET "password_hash" = EXCLUDED."password_hash", "is_active" = true, "updated_at" = NOW()`,
      [adminEmail.toLowerCase(), passwordHash],
    );

    const settings = fallbackSiteData.settings;
    await client.query(
      `INSERT INTO "site_settings" (
        "id", "site_name", "legal_name", "description", "phone", "email", "address", "company_profile_url", "logo_url", "footer_logo_url",
        "default_seo_title", "default_seo_description", "social_image_url", "social_links", "navigation"
      ) VALUES ('default',$1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
      ON CONFLICT ("id") DO NOTHING`,
      [
        settings.siteName, settings.legalName, settings.description, settings.phone,
        settings.email, settings.address, settings.companyProfileUrl, settings.logoUrl,
        settings.footerLogoUrl, settings.defaultSeoTitle, settings.defaultSeoDescription,
        settings.socialImageUrl, JSON.stringify(settings.socialLinks), JSON.stringify(settings.navigation),
      ],
    );

    for (const page of fallbackSiteData.pages) {
      await client.query(
        `INSERT INTO "pages" ("slug", "label", "hero_eyebrow", "hero_title", "hero_intro", "content", "seo_title", "seo_description", "published")
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT ("slug") DO NOTHING`,
        [page.slug, page.label, page.heroEyebrow, page.heroTitle, page.heroIntro, JSON.stringify(page.content), page.seoTitle, page.seoDescription, page.published],
      );
    }
    for (const project of fallbackSiteData.projects) await seedProject(client, project);
    for (const service of fallbackSiteData.services) await seedService(client, service);
    await client.query('COMMIT');
    console.log(
      `Seeded 1 administrator, ${fallbackSiteData.pages.length} pages, ${fallbackSiteData.projects.length} projects, and ${fallbackSiteData.services.length} services.`,
    );
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

seed()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
