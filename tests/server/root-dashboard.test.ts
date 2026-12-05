import { afterEach, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { createApp } from '../../src/server/app.js';
import type { SimulatorConfig } from '../../src/modules/config/types.js';

const config: SimulatorConfig = {
  host: '127.0.0.1',
  port: 4500,
  basePath: '',
  allowedOrigins: ['*'],
  agreementPath: 'agreement.docx',
  responses: {},
};

describe('server root developer experience', () => {
  const apps: FastifyInstance[] = [];

  afterEach(async () => {
    await Promise.all(apps.splice(0).map((app) => app.close()));
  });

  it('redirects GET / to the local dashboard', async () => {
    const app = createApp({ config, agreement: { endpoints: [] } });
    apps.push(app);
    await app.ready();

    const response = await app.inject({ method: 'GET', url: '/' });

    expect(response.statusCode).toBe(302);
    expect(response.headers.location).toBe('/_moksy');
  });

  it('keeps the normal JSON 404 when the dashboard is disabled', async () => {
    const app = createApp({
      config,
      agreement: { endpoints: [] },
      dashboardEnabled: false,
    });
    apps.push(app);
    await app.ready();

    const response = await app.inject({ method: 'GET', url: '/' });

    expect(response.statusCode).toBe(404);
    expect(response.json().error).toBe('Not Found');
  });
});
