'use client';

/* eslint-disable @next/next/no-img-element */

import { FormEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { adminFetch, mediaUrl } from '@/lib/admin-api';
import type { CmsService } from '@/lib/site-data';

type ServiceDraft = Omit<CmsService, 'id'> & { id?: string };

const emptyService: ServiceDraft = {
  slug: '',
  title: '',
  shortDescription: '',
  description: '',
  category: 'EPC Delivery',
  features: [],
  imageUrl: '',
  published: true,
  sortOrder: 0,
  seoTitle: '',
  seoDescription: '',
};

export default function ServicesAdmin() {
  const [services, setServices] = useState<CmsService[]>([]);
  const [editing, setEditing] = useState<ServiceDraft | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = () =>
    adminFetch<CmsService[]>('/admin/services')
      .then(setServices)
      .catch((reason) => setError(reason.message));

  useEffect(() => {
    void load();
  }, []);

  function field<K extends keyof ServiceDraft>(key: K, value: ServiceDraft[K]) {
    setEditing((current) =>
      current ? { ...current, [key]: value } : current,
    );
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    setBusy(true);
    setError('');
    const payload = {
      slug: editing.slug,
      title: editing.title,
      shortDescription: editing.shortDescription,
      description: editing.description,
      category: editing.category,
      features: editing.features,
      imageUrl: editing.imageUrl || null,
      published: editing.published,
      sortOrder: editing.sortOrder,
      seoTitle: editing.seoTitle || null,
      seoDescription: editing.seoDescription || null,
    };
    try {
      await adminFetch(
        editing.id ? `/admin/services/${editing.id}` : '/admin/services',
        {
          method: editing.id ? 'PATCH' : 'POST',
          body: JSON.stringify(payload),
        },
      );
      setEditing(null);
      await load();
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : 'Unable to save service.',
      );
    } finally {
      setBusy(false);
    }
  }

  async function remove(service: CmsService) {
    if (!window.confirm(`Delete “${service.title}”? This cannot be undone.`))
      return;
    try {
      await adminFetch(`/admin/services/${service.id}`, { method: 'DELETE' });
      await load();
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : 'Unable to delete service.',
      );
    }
  }

  return (
    <>
      <div className="gb-admin-top">
        <div>
          <h1>Services</h1>
          <p>
            Manage the service lifecycle shown in the existing Capabilities UI.
          </p>
        </div>
        <Link className="gb-admin-link" href="/admin/media">
          Open media library →
        </Link>
      </div>
      {error && (
        <div className="gb-admin-error" style={{ marginBottom: 14 }}>
          {error}
        </div>
      )}
      <div className="gb-admin-toolbar">
        <span>{services.length} services</span>
        <button
          className="gb-admin-button"
          onClick={() =>
            setEditing({ ...emptyService, sortOrder: services.length + 1 })
          }
        >
          Add service
        </button>
      </div>
      <div className="gb-admin-table-wrap">
        <table className="gb-admin-table">
          <thead>
            <tr>
              <th>Service</th>
              <th>Category</th>
              <th>Order</th>
              <th>Published</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id}>
                <td>
                  <div
                    style={{ display: 'flex', gap: 12, alignItems: 'center' }}
                  >
                    {service.imageUrl ? (
                      <img
                        className="gb-admin-thumb"
                        src={mediaUrl(service.imageUrl)}
                        alt=""
                      />
                    ) : (
                      <span className="gb-admin-thumb" />
                    )}
                    <div>
                      <b>{service.title}</b>
                      <small style={{ display: 'block', color: '#7d858d' }}>
                        /{service.slug}
                      </small>
                    </div>
                  </div>
                </td>
                <td>{service.category}</td>
                <td>{service.sortOrder}</td>
                <td>
                  <span
                    className={`gb-admin-badge ${service.published ? '' : 'draft'}`}
                  >
                    {service.published ? 'Live' : 'Draft'}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      className="gb-admin-button secondary"
                      onClick={() => setEditing({ ...service })}
                    >
                      Edit
                    </button>
                    <button
                      className="gb-admin-button danger"
                      onClick={() => remove(service)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!services.length && (
          <div className="gb-admin-empty">No services yet.</div>
        )}
      </div>
      {editing && (
        <div className="gb-admin-modal" role="dialog" aria-modal="true">
          <form
            className="gb-admin-modal-panel gb-admin-form"
            onSubmit={save}
          >
            <div className="gb-admin-modal-head">
              <div>
                <h2>{editing.id ? 'Edit service' : 'New service'}</h2>
                <p>
                  Changes appear in the existing Capabilities lifecycle after
                  saving.
                </p>
              </div>
              <button
                type="button"
                className="gb-admin-close"
                aria-label="Close"
                onClick={() => setEditing(null)}
              >
                ×
              </button>
            </div>
            <div className="gb-admin-form-grid">
              <div className="gb-admin-field">
                <label>Title</label>
                <input
                  value={editing.title}
                  onChange={(event) => field('title', event.target.value)}
                  required
                />
              </div>
              <div className="gb-admin-field">
                <label>URL slug</label>
                <input
                  value={editing.slug}
                  onChange={(event) =>
                    field(
                      'slug',
                      event.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/^-|-$/g, ''),
                    )
                  }
                  required
                />
              </div>
              <div className="gb-admin-field">
                <label>Category</label>
                <input
                  value={editing.category}
                  onChange={(event) => field('category', event.target.value)}
                  required
                />
              </div>
              <div className="gb-admin-field">
                <label>Short lifecycle label</label>
                <input
                  value={editing.shortDescription}
                  onChange={(event) =>
                    field('shortDescription', event.target.value)
                  }
                  required
                />
              </div>
              <div className="gb-admin-field full">
                <label>Description</label>
                <textarea
                  value={editing.description}
                  onChange={(event) =>
                    field('description', event.target.value)
                  }
                  required
                />
              </div>
              <div className="gb-admin-field full">
                <label>Features — one item per line</label>
                <textarea
                  value={editing.features.join('\n')}
                  onChange={(event) =>
                    field(
                      'features',
                      event.target.value
                        .split('\n')
                        .map((item) => item.trim())
                        .filter(Boolean),
                    )
                  }
                />
              </div>
              <div className="gb-admin-field full">
                <label>Image URL</label>
                <input
                  value={editing.imageUrl ?? ''}
                  onChange={(event) => field('imageUrl', event.target.value)}
                  placeholder="/uploads/image.jpg or /legacy-assets/image.jpg"
                />
                {editing.imageUrl && (
                  <img
                    src={mediaUrl(editing.imageUrl)}
                    alt="Preview"
                    style={{
                      width: '100%',
                      maxHeight: 230,
                      objectFit: 'cover',
                      borderRadius: 10,
                    }}
                  />
                )}
              </div>
              <div className="gb-admin-field">
                <label>Sort order</label>
                <input
                  type="number"
                  min="0"
                  value={editing.sortOrder}
                  onChange={(event) =>
                    field('sortOrder', Number(event.target.value))
                  }
                />
              </div>
              <div />
              <div className="gb-admin-field full">
                <label>SEO title (maximum 70 characters)</label>
                <input
                  maxLength={70}
                  value={editing.seoTitle ?? ''}
                  onChange={(event) => field('seoTitle', event.target.value)}
                />
              </div>
              <div className="gb-admin-field full">
                <label>SEO description (maximum 170 characters)</label>
                <textarea
                  maxLength={170}
                  value={editing.seoDescription ?? ''}
                  onChange={(event) =>
                    field('seoDescription', event.target.value)
                  }
                />
              </div>
              <label className="gb-admin-check">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(event) =>
                    field('published', event.target.checked)
                  }
                />{' '}
                Published on website
              </label>
            </div>
            {error && <div className="gb-admin-error">{error}</div>}
            <div className="gb-admin-actions">
              <button
                type="button"
                className="gb-admin-button secondary"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <button className="gb-admin-button" disabled={busy}>
                {busy ? 'Saving…' : 'Save service'}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
