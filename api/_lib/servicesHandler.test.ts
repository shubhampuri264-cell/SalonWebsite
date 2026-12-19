import type { VercelRequest, VercelResponse } from '@vercel/node';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { calls, result } = vi.hoisted(() => ({
  calls: [] as unknown[][],
  result: { data: [] as unknown, error: null as { message: string } | null },
}));

vi.mock('./supabase', () => {
  const query: Record<string, unknown> = {
    then: (resolve: (value: typeof result) => unknown) => resolve(result),
  };
  for (const method of ['select', 'eq', 'lte', 'or', 'order']) {
    query[method] = (...args: unknown[]) => {
      calls.push([method, ...args]);
      return query;
    };
  }
  return {
    supabaseAdmin: {
      from: (table: string) => {
        calls.push(['from', table]);
        return query;
      },
    },
  };
});

import handler from '../services';

async function get(query: Record<string, string>) {
  const out = { status: 200, body: undefined as unknown };
  const res = {
    status(code: number) { out.status = code; return res; },
    json(body: unknown) { out.body = body; return res; },
  };
  await handler(
    { method: 'GET', query } as unknown as VercelRequest,
    res as unknown as VercelResponse,
  );
  return out;
}

describe('GET /api/services', () => {
  beforeEach(() => {
    calls.length = 0;
    result.data = [{ id: '1' }];
    result.error = null;
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('still serves the service menu when no resource is named', async () => {
    const out = await get({});
    expect(out).toEqual({ status: 200, body: [{ id: '1' }] });
    expect(calls[0]).toEqual(['from', 'services']);
  });

  it('keeps an offer up through its last evening in New York', async () => {
    // 11:30pm on Dec 31 in New York is already Jan 1 in UTC.
    vi.setSystemTime(new Date('2027-01-01T04:30:00Z'));
    await get({ resource: 'promotions' });
    expect(calls).toContainEqual(['from', 'promotions']);
    expect(calls).toContainEqual(['eq', 'is_active', true]);
    expect(calls).toContainEqual(['lte', 'starts_on', '2026-12-31']);
    expect(calls).toContainEqual(['or', 'ends_on.is.null,ends_on.gte.2026-12-31']);
  });

  it('drops it at midnight New York time', async () => {
    vi.setSystemTime(new Date('2027-01-01T05:00:00Z'));
    await get({ resource: 'promotions' });
    expect(calls).toContainEqual(['or', 'ends_on.is.null,ends_on.gte.2027-01-01']);
  });

  it('does not leak database errors to the public', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    result.error = { message: 'relation "promotions" does not exist' };
    const out = await get({ resource: 'promotions' });
    expect(out).toEqual({ status: 500, body: { error: 'Could not load offers' } });
  });

  it('rejects an unknown resource without touching the database', async () => {
    const out = await get({ resource: 'appointments' });
    expect(out.status).toBe(400);
    expect(calls).toEqual([]);
  });
});
