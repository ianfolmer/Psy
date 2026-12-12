import { isSupabaseConfigured } from './supabase'

export interface SubmitResult {
  /** True when the record was persisted, or simulated in demo mode. */
  ok: boolean
  /** True when no backend is configured and the write was simulated. */
  demo: boolean
  /** New row id when a real insert succeeded. */
  id?: string
}

/**
 * Run a real write when a Supabase backend is configured; otherwise simulate
 * (demo mode) so the starter flow still completes. Never throws.
 *
 * `write` performs the actual persistence via the established data layer
 * (e.g. `() => table.add(row)` from useSupabaseTable), returning the new id (or
 * any non-null value) on success and null on failure.
 */
export async function submitOrSimulate(
  write: () => Promise<string | null>,
  opts: { simulateMs?: number } = {},
): Promise<SubmitResult> {
  if (!isSupabaseConfigured()) {
    await new Promise((r) => setTimeout(r, opts.simulateMs ?? 600))
    return { ok: true, demo: true }
  }
  const id = await write()
  return id ? { ok: true, demo: false, id } : { ok: false, demo: false }
}
