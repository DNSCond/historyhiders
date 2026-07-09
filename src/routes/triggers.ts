import { Hono } from 'hono';
import type { OnAppInstallRequest, TriggerResponse } from '@devvit/web/shared';

export const triggers = new Hono;

triggers.post('/on-mod-action', async (c) => {
  const input = await c.req.json<OnAppInstallRequest>();
  console.log(JSON.stringify(input, null, 2));

  return c.json<TriggerResponse>({ status: 'success' }, 200);
});
