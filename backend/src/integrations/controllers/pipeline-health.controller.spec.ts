import { describe, expect, it, jest } from '@jest/globals';

import { type AuthenticatedUser } from '../../auth/interfaces/jwt-payload.interface';
import { type PipelineHealthService } from '../services/pipeline-health.service';

import { PipelineHealthController } from './pipeline-health.controller';

describe(PipelineHealthController.name, () => {
  it('delegates health checks to the integration service', async () => {
    const health = {
      telemetryBridge: { status: 'idle' as const, lastEventAt: null, minutesSinceLastEvent: null },
      bullmq: { status: 'operational' as const, waiting: 0, active: 0, failed: 0 },
      postgres: { status: 'operational' as const, latencyMs: 5 },
      llm: { status: 'unconfigured' as const, provider: null, model: null },
    };
    const getForUser = jest.fn((_userId: AuthenticatedUser['id']) => Promise.resolve(health));
    const pipelineHealth = { getForUser } as unknown as PipelineHealthService;
    const controller = new PipelineHealthController(pipelineHealth);
    const user: AuthenticatedUser = {
      id: 'u_user123',
      email: 'developer@example.com',
      displayName: 'Developer',
      timezone: 'Europe/Warsaw',
      hourlyRate: 50,
      currency: 'PLN',
    };

    await expect(controller.getPipelineHealth(user)).resolves.toEqual(health);
    expect(getForUser).toHaveBeenCalledWith(user.id);
  });
});
