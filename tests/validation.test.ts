import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { BadRequestError } from '../src/server/errors';
import {
  inquiryStatusSchema,
  loginSchema,
  projectSchema,
  serviceUpdateSchema,
  validate,
} from '../src/server/validation';

const validProject = {
  slug: 'test-airport-project',
  title: 'Test Airport Project',
  summary: 'A complete test project summary for validation.',
  body: null,
  sector: 'Aviation',
  category: 'Airport Infrastructure',
  location: 'Abu Dhabi',
  country: 'United Arab Emirates',
  status: 'Completed',
  year: null,
  client: 'Test Client',
  completionDate: '2026-08-04',
  valueLabel: null,
  scope: ['Testing'],
  heroImageUrl: null,
  gallery: [],
  featured: false,
  published: true,
  sortOrder: 99,
  seoTitle: null,
  seoDescription: null,
};

describe('CMS request validation', () => {
  it('accepts the complete project administration contract', () => {
    assert.deepEqual(validate(projectSchema, validProject), validProject);
  });

  it('rejects unsafe project slugs and unknown fields', () => {
    assert.throws(
      () =>
        validate(projectSchema, {
          ...validProject,
          slug: '../Unsafe Slug',
          unexpected: true,
        }),
      BadRequestError,
    );
  });

  it('supports partial service edits without weakening create validation', () => {
    assert.deepEqual(validate(serviceUpdateSchema, { title: 'Updated Service' }), {
      title: 'Updated Service',
    });
  });

  it('validates administrator credentials and inquiry workflow states', () => {
    assert.equal(
      validate(loginSchema, {
        email: 'admin@globalbuilders.ae',
        password: 'secret',
      }).email,
      'admin@globalbuilders.ae',
    );
    assert.throws(
      () => validate(inquiryStatusSchema, { status: 'DELETED' }),
      BadRequestError,
    );
  });
});
