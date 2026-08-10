import 'server-only';
import { randomUUID } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { BadRequestError } from './errors';

const allowedTypes: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'application/pdf': '.pdf',
};

function storageClient() {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  const bucket = process.env.SUPABASE_STORAGE_BUCKET;
  if (!url || !secretKey || !bucket) return null;
  return {
    bucket,
    client: createClient(url, secretKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    }),
  };
}

export interface StoredFile {
  filename: string;
  url: string;
}

export async function storeFile(input: {
  originalName: string;
  mimeType: string;
  buffer: Buffer;
}): Promise<StoredFile> {
  const fallbackExtension = allowedTypes[input.mimeType];
  if (!fallbackExtension) throw new BadRequestError('Unsupported file type.');
  const suppliedExtension = extname(input.originalName).toLowerCase();
  const extension = suppliedExtension || fallbackExtension;
  const filename = `${randomUUID()}${extension}`;
  const storage = storageClient();

  if (storage) {
    const path = `website/${filename}`;
    const { error } = await storage.client.storage
      .from(storage.bucket)
      .upload(path, input.buffer, {
        contentType: input.mimeType,
        cacheControl: '31536000',
        upsert: false,
      });
    if (error) throw error;
    return {
      filename,
      url: storage.client.storage.from(storage.bucket).getPublicUrl(path).data
        .publicUrl,
    };
  }

  if (process.env.VERCEL) {
    throw new Error(
      'Supabase Storage variables are required for uploads on Vercel.',
    );
  }
  const uploadDir = join(process.cwd(), 'public', 'uploads');
  await mkdir(uploadDir, { recursive: true });
  await writeFile(join(uploadDir, filename), input.buffer);
  return { filename, url: `/uploads/${filename}` };
}

export async function removeFile(input: StoredFile) {
  const storage = storageClient();
  if (storage && input.url.includes('/storage/v1/object/public/')) {
    const marker = `/${storage.bucket}/`;
    const markerIndex = input.url.indexOf(marker);
    if (markerIndex >= 0) {
      const path = decodeURIComponent(
        input.url.slice(markerIndex + marker.length),
      );
      const { error } = await storage.client.storage
        .from(storage.bucket)
        .remove([path]);
      if (error) throw error;
    }
    return;
  }

  try {
    await unlink(join(process.cwd(), 'public', 'uploads', input.filename));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  }
}
