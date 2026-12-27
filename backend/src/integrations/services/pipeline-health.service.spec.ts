import { describe, expect, it, jest } from '@jest/globals';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';

import { type TypeId } from '@devpulse/lib';

import { WorkSession } from '../../telemetry/entities/work-session.entity';
import { TelemetryQueue } from '../../telemetry/queue/telemetry.queue';
import { User } from '../../users/entities/user.entity';

import { PipelineHealthService } from './pipeline-health.service';

describe(PipelineHealthService.name, () => {
  const userId = 'u_user123' as TypeId<'users'>;

  it('keeps remaining components when BullMQ is down', async () => {
    const service = await createService({
      queueError: new Error('redis unavailable'),
    });

    const health = await service.getForUser(userId);

    expect(health.bullmq).toEqual({
      waiting: 0,
      active: 0,
      failed: 0,
      status: 'down',
    });
    expect(health.postgres.status).toBe('operational');
    expect(health.llm.status).toBe('unconfigured');
    expect(health.telemetryBridge.status).toBe('idle');
  });

  it('marks postgres down without failing the whole check', async () => {
    const service = await createService({
      latencyError: new Error('db unavailable'),
      lastEventError: new Error('db unavailable'),
      llmError: new Error('db unavailable'),
    });

    const health = await service.getForUser(userId);

    expect(health.postgres).toEqual({ latencyMs: 0, status: 'down' });
    expect(health.llm.status).toBe('down');
    expect(health.bullmq.status).toBe('operational');
    expect(health.telemetryBridge.lastEventAt).toBeNull();
  });
});

async function createService(options: {
  queueError?: Error;
  latencyError?: Error;
  lastEventError?: Error;
  llmError?: Error;
}): Promise<PipelineHealthService> {
  const sessionRepo = {
    findOne: jest.fn(() => {
      if (options.lastEventError) {
        throw options.lastEventError;
      }

      return null;
    }),

    query: jest.fn(() => {
      if (options.latencyError) {
        throw options.latencyError;
      }

      return [{ '?column?': 1 }];
    }),
  };

  const queryBuilder = {
    select: jest.fn().mockReturnThis(),
    addSelect: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),

    getRawOne: jest.fn(() => {
      if (options.llmError) {
        throw options.llmError;
      }

      return {
        user_llm_provider: null,
        user_llm_model: null,
        hasKey: false,
      };
    }),
  };

  const userRepo = {
    createQueryBuilder: jest.fn(() => queryBuilder),
  };

  const telemetryQueue = {
    getQueueMetrics: jest.fn(() => {
      if (options.queueError) {
        throw options.queueError;
      }

      return {
        waiting: 0,
        active: 0,
        failed: 0,
      };
    }),
  };

  const moduleRef = await Test.createTestingModule({
    providers: [
      PipelineHealthService,
      {
        provide: getRepositoryToken(WorkSession),
        useValue: sessionRepo,
      },
      {
        provide: getRepositoryToken(User),
        useValue: userRepo,
      },
      {
        provide: TelemetryQueue,
        useValue: telemetryQueue,
      },
    ],
  }).compile();

  return moduleRef.get(PipelineHealthService);
}
