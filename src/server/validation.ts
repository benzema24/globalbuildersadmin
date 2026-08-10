import { z } from 'zod';
import { BadRequestError } from './errors';

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase words separated by hyphens.');
const nullableText = z.string().nullable();

export const loginSchema = z
  .object({ email: z.email(), password: z.string().min(1) })
  .strict();

export const projectSchema = z
  .object({
    slug,
    title: z.string().min(2).max(160),
    summary: z.string().min(10),
    body: nullableText,
    sector: z.string().min(1),
    category: z.string().min(1).max(120),
    location: z.string().min(1),
    country: z.string().min(1),
    status: z.string().min(1),
    year: nullableText,
    client: nullableText,
    completionDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .nullable(),
    valueLabel: nullableText,
    scope: z.array(z.string()),
    heroImageUrl: nullableText,
    gallery: z.array(z.string()),
    featured: z.boolean(),
    published: z.boolean(),
    sortOrder: z.number().int().min(0),
    seoTitle: nullableText,
    seoDescription: nullableText,
  })
  .strict();

export const projectUpdateSchema = projectSchema.partial().strict();

export const serviceSchema = z
  .object({
    slug,
    title: z.string().min(2).max(160),
    shortDescription: z.string().min(2).max(180),
    description: z.string().min(10),
    category: z.string().min(1).max(120),
    features: z.array(z.string()),
    imageUrl: nullableText,
    published: z.boolean(),
    sortOrder: z.number().int().min(0),
    seoTitle: z.string().max(70).nullable(),
    seoDescription: z.string().max(170).nullable(),
  })
  .strict();

export const serviceUpdateSchema = serviceSchema.partial().strict();

export const pageUpdateSchema = z
  .object({
    label: z.string().min(1).optional(),
    heroEyebrow: z.string().nullable().optional(),
    heroTitle: z.string().min(2).optional(),
    heroIntro: z.string().min(10).optional(),
    content: z.record(z.string(), z.unknown()).optional(),
    seoTitle: z.string().max(70).optional(),
    seoDescription: z.string().max(170).optional(),
    published: z.boolean().optional(),
  })
  .strict();

export const settingsUpdateSchema = z
  .object({
    siteName: z.string().optional(),
    legalName: z.string().optional(),
    description: z.string().optional(),
    phone: z.string().optional(),
    email: z.email().optional(),
    address: z.string().optional(),
    companyProfileUrl: z.string().nullable().optional(),
    logoUrl: z.string().nullable().optional(),
    footerLogoUrl: z.string().nullable().optional(),
    defaultSeoTitle: z.string().max(70).optional(),
    defaultSeoDescription: z.string().max(170).optional(),
    socialImageUrl: z.string().nullable().optional(),
    socialLinks: z.record(z.string(), z.string()).optional(),
    navigation: z
      .array(z.object({ label: z.string(), href: z.string() }).strict())
      .optional(),
  })
  .strict();

export const inquirySchema = z
  .object({
    name: z.string().min(2).max(120),
    organization: z.string().max(160).nullable().default(null),
    email: z.email(),
    phone: z.string().max(40).nullable().default(null),
    sector: z.string().max(120).nullable().default(null),
    purpose: z.string().max(120).nullable().default(null),
    message: z.string().max(4000).nullable().default(null),
    sourcePage: z.string().max(120).nullable().default(null),
  })
  .strict();

export const inquiryStatusSchema = z
  .object({ status: z.enum(['NEW', 'CONTACTED', 'CLOSED']) })
  .strict();

export function validate<T>(schema: z.ZodType<T>, value: unknown): T {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  const details = result.error.issues.map((issue) => {
    const path = issue.path.length ? `${issue.path.join('.')}: ` : '';
    return `${path}${issue.message}`;
  });
  throw new BadRequestError('Please correct the submitted fields.', details);
}
