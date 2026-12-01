import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { DEFAULT_SITE_DATA, SiteCMSData } from '../data/instituteData';

const rawSupabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || '';
const rawSupabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || '';

function isValidHttpUrl(value: string): boolean {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function initSupabaseClient(): SupabaseClient | null {
  if (!isValidHttpUrl(rawSupabaseUrl) || !rawSupabaseAnonKey) {
    return null;
  }
  try {
    return createClient(rawSupabaseUrl, rawSupabaseAnonKey);
  } catch {
    return null;
  }
}

export const supabase: SupabaseClient | null = initSupabaseClient();
export const isSupabaseConfigured = supabase !== null;

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

/**
 * Validates image URLs so unsafe schemes (javascript:, data:text/html, etc.) are never rendered.
 */
export function sanitizeImageUrl(url: string, fallback = ''): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('/src/assets/') || trimmed.startsWith('/assets/')) {
    return trimmed;
  }
  if (trimmed.startsWith('blob:')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }
  return fallback;
}

/**
 * Validates external redirect URLs so only http: and https: destinations are permitted.
 */
export function sanitizeExternalUrl(url?: string): string | undefined {
  const trimmed = (url || '').trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

/**
 * Deeply merges saved remote CMS JSON with DEFAULT_SITE_DATA so missing keys never break the UI.
 */
export function mergeSiteData(partial: Partial<SiteCMSData> | null | undefined): SiteCMSData {
  if (!partial || typeof partial !== 'object') {
    return DEFAULT_SITE_DATA;
  }
  return {
    contact: { ...DEFAULT_SITE_DATA.contact, ...(partial.contact || {}) },
    instituteSummary: partial.instituteSummary || DEFAULT_SITE_DATA.instituteSummary,
    spotlights: Array.isArray(partial.spotlights) && partial.spotlights.length > 0
      ? partial.spotlights
      : DEFAULT_SITE_DATA.spotlights,
    actionCards: Array.isArray(partial.actionCards) && partial.actionCards.length > 0
      ? partial.actionCards
      : DEFAULT_SITE_DATA.actionCards,
    dispatches: Array.isArray(partial.dispatches) && partial.dispatches.length > 0
      ? partial.dispatches
      : DEFAULT_SITE_DATA.dispatches,
    archaeologists: Array.isArray(partial.archaeologists) && partial.archaeologists.length > 0
      ? partial.archaeologists
      : DEFAULT_SITE_DATA.archaeologists,
    historyTimeline: Array.isArray(partial.historyTimeline) && partial.historyTimeline.length > 0
      ? partial.historyTimeline
      : DEFAULT_SITE_DATA.historyTimeline,
    events: Array.isArray(partial.events) && partial.events.length > 0
      ? partial.events
      : DEFAULT_SITE_DATA.events,
    magazineIssue: {
      ...DEFAULT_SITE_DATA.magazineIssue,
      ...(partial.magazineIssue || {}),
      features:
        partial.magazineIssue && Array.isArray(partial.magazineIssue.features) && partial.magazineIssue.features.length > 0
          ? partial.magazineIssue.features
          : DEFAULT_SITE_DATA.magazineIssue.features,
    },
    journalCard: {
      ...DEFAULT_SITE_DATA.journalCard,
      ...(partial.journalCard || {}),
    },
    archiveRecords: Array.isArray(partial.archiveRecords) && partial.archiveRecords.length > 0
      ? partial.archiveRecords
      : DEFAULT_SITE_DATA.archiveRecords,
    fieldSchool: {
      ...DEFAULT_SITE_DATA.fieldSchool,
      ...(partial.fieldSchool || {}),
      sessions:
        partial.fieldSchool && Array.isArray(partial.fieldSchool.sessions) && partial.fieldSchool.sessions.length > 0
          ? partial.fieldSchool.sessions
          : DEFAULT_SITE_DATA.fieldSchool.sessions,
    },
    pages: {
      ...DEFAULT_SITE_DATA.pages,
      ...(partial.pages || {}),
    },
  };
}

export async function loadSiteContent(): Promise<SiteCMSData> {
  if (!supabase) return DEFAULT_SITE_DATA;
  const { data, error } = await supabase
    .from('site_content')
    .select('data')
    .eq('id', 'main')
    .maybeSingle();

  if (error || !data?.data) {
    return DEFAULT_SITE_DATA;
  }
  return mergeSiteData(data.data as Partial<SiteCMSData>);
}

export async function saveSiteContent(
  payload: SiteCMSData,
  adminEmail: string
): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) {
    return {
      ok: false,
      error: 'Supabase environment variables are not configured yet.',
    };
  }
  const { error } = await supabase.from('site_content').upsert(
    {
      id: 'main',
      data: payload,
      updated_at: new Date().toISOString(),
      updated_by: adminEmail,
    },
    { onConflict: 'id' }
  );

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function uploadSiteImage(
  file: File
): Promise<{ url?: string; error?: string }> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return { error: 'Only JPG, PNG, or WebP images are permitted.' };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return { error: 'Image must be 5 MB or smaller.' };
  }

  // In preview mode without Supabase keys, provide an instant local object URL preview
  if (!supabase) {
    const previewUrl = URL.createObjectURL(file);
    return { url: previewUrl };
  }

  const ext = file.name.split('.').pop()?.replace(/[^a-zA-Z0-9]/g, '') || 'jpg';
  const safePath = `cms/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('site-media')
    .upload(safePath, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    return { error: uploadError.message };
  }

  const { data } = supabase.storage.from('site-media').getPublicUrl(safePath);
  return { url: sanitizeImageUrl(data.publicUrl) };
}
