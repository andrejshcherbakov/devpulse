import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { type PipelineHealth, type TypeId } from '@devpulse/lib';

import { WorkSession } from '../../telemetry/entities/work-session.entity';
import { TelemetryQueue } from '../../telemetry/queue/telemetry.queue';
import { User } from '../../users/entities/user.entity';

const LATENCY_THRESHOLD_MS = 100;

@Injectable()
export class PipelineHealthService {
  private readonly logger = new Logger(PipelineHealthService.name);

  constructor(
    @InjectRepository(WorkSession)
    private readonly sessionRepo: Repository<WorkSession>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly telemetryQueue: TelemetryQueue,
  ) {}

  public async getForUser(userId: TypeId<'users'>): Promise<PipelineHealth> {
    const [lastEvent, queueMetrics, llmInfo, latencyMs] = await Promise.all([
      this.sessionRepo.findOne({
        where: { userId },
        order: { endedAt: 'DESC' },
        select: ['startedAt', 'endedAt'],
      }),
      this.telemetryQueue.getQueueMetrics(),
      this.userRepo
        .createQueryBuilder('user')
        .select(['user.llmProvider', 'user.llmModel'])
        .addSelect('(user.openai_key IS NOT NULL)', 'hasKey')
        .where('user.id = :userId', { userId })
        .getRawOne<{
          user_llm_provider: 'openrouter' | 'openai' | 'custom' | null;
          user_llm_model: string | null;
          hasKey: boolean;
        }>(),
      this.measureDbLatency(),
    ]);

    const lastEventAt = lastEvent ? (lastEvent.endedAt ?? lastEvent.startedAt) : null;
    const minutesSinceLastEvent = lastEventAt
      ? Math.floor((Date.now() - lastEventAt.getTime()) / 60_000)
      : null;

    return {
      telemetryBridge: {
        status:
          minutesSinceLastEvent !== null && minutesSinceLastEvent < 10 ? 'operational' : 'idle',
        lastEventAt: lastEventAt?.toISOString() ?? null,
        minutesSinceLastEvent,
      },
      bullmq: {
        waiting: queueMetrics.waiting,
        active: queueMetrics.active,
        failed: queueMetrics.failed,
        status: queueMetrics.failed === 0 ? 'operational' : 'degraded',
      },
      postgres: {
        latencyMs: latencyMs ?? 0,
        status: latencyMs !== null && latencyMs < LATENCY_THRESHOLD_MS ? 'operational' : 'degraded',
      },
      llm: {
        status: llmInfo?.hasKey ? 'operational' : 'unconfigured',
        provider: llmInfo?.user_llm_provider ?? null,
        model: llmInfo?.user_llm_model ?? null,
      },
    };
  }

  private async measureDbLatency(): Promise<number | null> {
    const start = performance.now();

    try {
      await this.sessionRepo.query('SELECT 1');
      return Math.round((performance.now() - start) * 10) / 10;
    } catch (error) {
      this.logger.warn('DB latency probe failed', error);
      return null;
    }
  }
}
