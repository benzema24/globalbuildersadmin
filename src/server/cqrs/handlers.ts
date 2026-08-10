import 'server-only';
import { compare } from 'bcryptjs';
import type {
  CmsPage,
  CmsProject,
  CmsService,
  CmsSettings,
  SiteData,
} from '@/lib/site-data';
import { signAdminSession } from '../auth';
import { camelizeRow, sql } from '../database';
import {
  ConflictError,
  NotFoundError,
  UnauthorizedError,
} from '../errors';
import { removeFile, storeFile } from '../storage';
import { MessageBus } from './bus';
import {
  CreateInquiryCommand,
  CreateProjectCommand,
  CreateServiceCommand,
  DeleteAssetCommand,
  DeleteProjectCommand,
  DeleteServiceCommand,
  GetAssetsQuery,
  GetInquiriesQuery,
  GetPageQuery,
  GetPagesQuery,
  GetProjectQuery,
  GetProjectsQuery,
  GetServiceQuery,
  GetServicesQuery,
  GetSettingsQuery,
  GetSiteQuery,
  LoginCommand,
  UpdateInquiryStatusCommand,
  UpdatePageCommand,
  UpdateProjectCommand,
  UpdateServiceCommand,
  UpdateSettingsCommand,
  UploadAssetCommand,
  type AssetRecord,
  type InquiryRecord,
  type LoginResult,
} from './messages';

type FieldMap = Record<string, { column: string; json?: boolean }>;

const projectFields: FieldMap = {
  slug: { column: 'slug' },
  title: { column: 'title' },
  summary: { column: 'summary' },
  body: { column: 'body' },
  sector: { column: 'sector' },
  category: { column: 'category' },
  location: { column: 'location' },
  country: { column: 'country' },
  status: { column: 'status' },
  year: { column: 'year' },
  client: { column: 'client' },
  completionDate: { column: 'completion_date' },
  valueLabel: { column: 'value_label' },
  scope: { column: 'scope', json: true },
  heroImageUrl: { column: 'hero_image_url' },
  gallery: { column: 'gallery', json: true },
  featured: { column: 'featured' },
  published: { column: 'published' },
  sortOrder: { column: 'sort_order' },
  seoTitle: { column: 'seo_title' },
  seoDescription: { column: 'seo_description' },
};

const serviceFields: FieldMap = {
  slug: { column: 'slug' },
  title: { column: 'title' },
  shortDescription: { column: 'short_description' },
  description: { column: 'description' },
  category: { column: 'category' },
  features: { column: 'features', json: true },
  imageUrl: { column: 'image_url' },
  published: { column: 'published' },
  sortOrder: { column: 'sort_order' },
  seoTitle: { column: 'seo_title' },
  seoDescription: { column: 'seo_description' },
};

const pageFields: FieldMap = {
  label: { column: 'label' },
  heroEyebrow: { column: 'hero_eyebrow' },
  heroTitle: { column: 'hero_title' },
  heroIntro: { column: 'hero_intro' },
  content: { column: 'content', json: true },
  seoTitle: { column: 'seo_title' },
  seoDescription: { column: 'seo_description' },
  published: { column: 'published' },
};

const settingsFields: FieldMap = {
  siteName: { column: 'site_name' },
  legalName: { column: 'legal_name' },
  description: { column: 'description' },
  phone: { column: 'phone' },
  email: { column: 'email' },
  address: { column: 'address' },
  companyProfileUrl: { column: 'company_profile_url' },
  logoUrl: { column: 'logo_url' },
  footerLogoUrl: { column: 'footer_logo_url' },
  defaultSeoTitle: { column: 'default_seo_title' },
  defaultSeoDescription: { column: 'default_seo_description' },
  socialImageUrl: { column: 'social_image_url' },
  socialLinks: { column: 'social_links', json: true },
  navigation: { column: 'navigation', json: true },
};

function mappedEntries(input: object, fields: FieldMap) {
  return Object.entries(input)
    .filter(([property, value]) => fields[property] && value !== undefined)
    .map(([property, value]) => ({
      column: fields[property].column,
      value: fields[property].json ? JSON.stringify(value) : value,
    }));
}

async function insertMapped<T>(table: string, input: object, fields: FieldMap) {
  const entries = mappedEntries(input, fields);
  const columns = entries.map(({ column }) => `"${column}"`).join(', ');
  const placeholders = entries.map((_, index) => `$${index + 1}`).join(', ');
  const result = await sql(
    `INSERT INTO "${table}" (${columns}) VALUES (${placeholders}) RETURNING *`,
    entries.map(({ value }) => value),
  );
  return camelizeRow<T>(result.rows[0]);
}

async function updateMapped<T>(
  table: string,
  identityColumn: string,
  identity: string,
  input: object,
  fields: FieldMap,
) {
  const entries = mappedEntries(input, fields);
  if (!entries.length) {
    const current = await sql(
      `SELECT * FROM "${table}" WHERE "${identityColumn}"::text = $1`,
      [identity],
    );
    return current.rows[0] ? camelizeRow<T>(current.rows[0]) : undefined;
  }
  const assignments = entries
    .map(({ column }, index) => `"${column}" = $${index + 1}`)
    .join(', ');
  const result = await sql(
    `UPDATE "${table}" SET ${assignments}, "updated_at" = NOW() WHERE "${identityColumn}"::text = $${entries.length + 1} RETURNING *`,
    [...entries.map(({ value }) => value), identity],
  );
  return result.rows[0] ? camelizeRow<T>(result.rows[0]) : undefined;
}

function duplicateSlug(error: unknown) {
  return (error as { code?: string }).code === '23505';
}

async function getSettings(): Promise<CmsSettings> {
  const result = await sql('SELECT * FROM "site_settings" WHERE "id" = $1', [
    'default',
  ]);
  if (!result.rows[0]) {
    throw new NotFoundError('Site settings have not been seeded.');
  }
  return camelizeRow<CmsSettings>(result.rows[0]);
}

async function getPages(publicOnly: boolean): Promise<CmsPage[]> {
  const result = await sql(
    `SELECT * FROM "pages" ${publicOnly ? 'WHERE "published" = true' : ''} ORDER BY "label" ASC`,
  );
  return result.rows.map((row) => camelizeRow<CmsPage>(row));
}

async function getPage(slug: string, publicOnly: boolean): Promise<CmsPage> {
  const result = await sql(
    `SELECT * FROM "pages" WHERE "slug" = $1 ${publicOnly ? 'AND "published" = true' : ''}`,
    [slug],
  );
  if (!result.rows[0]) throw new NotFoundError('Page not found.');
  return camelizeRow<CmsPage>(result.rows[0]);
}

async function getProjects(publicOnly: boolean): Promise<CmsProject[]> {
  const result = await sql(
    `SELECT * FROM "projects" ${publicOnly ? 'WHERE "published" = true' : ''} ORDER BY "sort_order" ASC, "created_at" DESC`,
  );
  return result.rows.map((row) => camelizeRow<CmsProject>(row));
}

async function getProject(
  idOrSlug: string,
  publicOnly: boolean,
): Promise<CmsProject> {
  const result = await sql(
    `SELECT * FROM "projects" WHERE ("id"::text = $1 OR "slug" = $1) ${publicOnly ? 'AND "published" = true' : ''}`,
    [idOrSlug],
  );
  if (!result.rows[0]) throw new NotFoundError('Project not found.');
  return camelizeRow<CmsProject>(result.rows[0]);
}

async function getServices(publicOnly: boolean): Promise<CmsService[]> {
  const result = await sql(
    `SELECT * FROM "services" ${publicOnly ? 'WHERE "published" = true' : ''} ORDER BY "sort_order" ASC, "created_at" ASC`,
  );
  return result.rows.map((row) => camelizeRow<CmsService>(row));
}

async function getService(
  idOrSlug: string,
  publicOnly: boolean,
): Promise<CmsService> {
  const result = await sql(
    `SELECT * FROM "services" WHERE ("id"::text = $1 OR "slug" = $1) ${publicOnly ? 'AND "published" = true' : ''}`,
    [idOrSlug],
  );
  if (!result.rows[0]) throw new NotFoundError('Service not found.');
  return camelizeRow<CmsService>(result.rows[0]);
}

export const queryBus = new MessageBus()
  .register<GetSettingsQuery, CmsSettings>('settings.get', () => getSettings())
  .register<GetPagesQuery, CmsPage[]>('pages.list', (message) =>
    getPages(message.publicOnly),
  )
  .register<GetPageQuery, CmsPage>('pages.get', (message) =>
    getPage(message.slug, message.publicOnly),
  )
  .register<GetProjectsQuery, CmsProject[]>('projects.list', (message) =>
    getProjects(message.publicOnly),
  )
  .register<GetProjectQuery, CmsProject>('projects.get', (message) =>
    getProject(message.idOrSlug, message.publicOnly),
  )
  .register<GetServicesQuery, CmsService[]>('services.list', (message) =>
    getServices(message.publicOnly),
  )
  .register<GetServiceQuery, CmsService>('services.get', (message) =>
    getService(message.idOrSlug, message.publicOnly),
  )
  .register<GetAssetsQuery, AssetRecord[]>('assets.list', async () => {
    const result = await sql(
      'SELECT * FROM "assets" ORDER BY "created_at" DESC',
    );
    return result.rows.map((row) => camelizeRow<AssetRecord>(row));
  })
  .register<GetInquiriesQuery, InquiryRecord[]>(
    'inquiries.list',
    async () => {
      const result = await sql(
        'SELECT * FROM "inquiries" ORDER BY "created_at" DESC',
      );
      return result.rows.map((row) => camelizeRow<InquiryRecord>(row));
    },
  )
  .register<GetSiteQuery, SiteData>('site.get', async () => {
    const [settings, pages, projects, services] = await Promise.all([
      getSettings(),
      getPages(true),
      getProjects(true),
      getServices(true),
    ]);
    return { settings, pages, projects, services };
  });

export const commandBus = new MessageBus()
  .register<LoginCommand, LoginResult>('auth.login', async (message) => {
    const result = await sql<{
      id: string;
      email: string;
      password_hash: string;
      display_name: string;
      is_active: boolean;
    }>(
      'SELECT "id", "email", "password_hash", "display_name", "is_active" FROM "admin_users" WHERE LOWER("email") = LOWER($1)',
      [message.email],
    );
    const user = result.rows[0];
    const fallbackHash =
      '$2b$10$4qXHGs7X0Ys3YdNXbJ.GzeZG2wN9J5mS3RZJ3iVZxOnAYCJk73wTW';
    const passwordMatches = await compare(
      message.password,
      user?.password_hash ?? fallbackHash,
    );
    if (!user || !user.is_active || !passwordMatches) {
      throw new UnauthorizedError('Invalid email or password.');
    }
    const principal = {
      sub: user.id,
      email: user.email,
      name: user.display_name,
    };
    return { principal, token: await signAdminSession(principal) };
  })
  .register<UpdateSettingsCommand, CmsSettings>(
    'settings.update',
    async (message) => {
      const settings = await updateMapped<CmsSettings>(
        'site_settings',
        'id',
        'default',
        message.input,
        settingsFields,
      );
      if (!settings) {
        throw new NotFoundError('Site settings have not been seeded.');
      }
      return settings;
    },
  )
  .register<UpdatePageCommand, CmsPage>('pages.update', async (message) => {
    const page = await updateMapped<CmsPage>(
      'pages',
      'slug',
      message.slug,
      message.input,
      pageFields,
    );
    if (!page) throw new NotFoundError('Page not found.');
    return page;
  })
  .register<CreateProjectCommand, CmsProject>(
    'projects.create',
    async (message) => {
      try {
        return await insertMapped<CmsProject>(
          'projects',
          message.input,
          projectFields,
        );
      } catch (error) {
        if (duplicateSlug(error)) {
          throw new ConflictError('That project slug is already in use.');
        }
        throw error;
      }
    },
  )
  .register<UpdateProjectCommand, CmsProject>(
    'projects.update',
    async (message) => {
      try {
        const project = await updateMapped<CmsProject>(
          'projects',
          'id',
          message.id,
          message.input,
          projectFields,
        );
        if (!project) throw new NotFoundError('Project not found.');
        return project;
      } catch (error) {
        if (duplicateSlug(error)) {
          throw new ConflictError('That project slug is already in use.');
        }
        throw error;
      }
    },
  )
  .register<DeleteProjectCommand, void>('projects.delete', async (message) => {
    const result = await sql(
      'DELETE FROM "projects" WHERE "id"::text = $1 RETURNING "id"',
      [message.id],
    );
    if (!result.rowCount) throw new NotFoundError('Project not found.');
  })
  .register<CreateServiceCommand, CmsService>(
    'services.create',
    async (message) => {
      try {
        return await insertMapped<CmsService>(
          'services',
          message.input,
          serviceFields,
        );
      } catch (error) {
        if (duplicateSlug(error)) {
          throw new ConflictError('That service slug is already in use.');
        }
        throw error;
      }
    },
  )
  .register<UpdateServiceCommand, CmsService>(
    'services.update',
    async (message) => {
      try {
        const service = await updateMapped<CmsService>(
          'services',
          'id',
          message.id,
          message.input,
          serviceFields,
        );
        if (!service) throw new NotFoundError('Service not found.');
        return service;
      } catch (error) {
        if (duplicateSlug(error)) {
          throw new ConflictError('That service slug is already in use.');
        }
        throw error;
      }
    },
  )
  .register<DeleteServiceCommand, void>('services.delete', async (message) => {
    const result = await sql(
      'DELETE FROM "services" WHERE "id"::text = $1 RETURNING "id"',
      [message.id],
    );
    if (!result.rowCount) throw new NotFoundError('Service not found.');
  })
  .register<UploadAssetCommand, AssetRecord>(
    'assets.upload',
    async (message) => {
      const stored = await storeFile(message.input);
      try {
        const result = await sql(
          `INSERT INTO "assets" ("filename", "original_name", "mime_type", "size", "url", "alt_text")
           VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
          [
            stored.filename,
            message.input.originalName,
            message.input.mimeType,
            message.input.size,
            stored.url,
            message.input.altText,
          ],
        );
        return camelizeRow<AssetRecord>(result.rows[0]);
      } catch (error) {
        await removeFile(stored).catch(() => undefined);
        throw error;
      }
    },
  )
  .register<DeleteAssetCommand, void>('assets.delete', async (message) => {
    const result = await sql(
      'DELETE FROM "assets" WHERE "id"::text = $1 RETURNING *',
      [message.id],
    );
    if (!result.rows[0]) throw new NotFoundError('Asset not found.');
    const asset = camelizeRow<AssetRecord>(result.rows[0]);
    await removeFile({ filename: asset.filename, url: asset.url });
  })
  .register<CreateInquiryCommand, InquiryRecord>(
    'inquiries.create',
    async (message) => {
      const input = message.input;
      const result = await sql(
        `INSERT INTO "inquiries" ("name", "organization", "email", "phone", "sector", "purpose", "message", "source_page")
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
        [
          input.name,
          input.organization,
          input.email,
          input.phone,
          input.sector,
          input.purpose,
          input.message,
          input.sourcePage,
        ],
      );
      return camelizeRow<InquiryRecord>(result.rows[0]);
    },
  )
  .register<UpdateInquiryStatusCommand, InquiryRecord>(
    'inquiries.updateStatus',
    async (message) => {
      const result = await sql(
        'UPDATE "inquiries" SET "status" = $1 WHERE "id"::text = $2 RETURNING *',
        [message.status, message.id],
      );
      if (!result.rows[0]) throw new NotFoundError('Inquiry not found.');
      return camelizeRow<InquiryRecord>(result.rows[0]);
    },
  );
