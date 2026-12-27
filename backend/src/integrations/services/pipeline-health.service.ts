import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { type PipelineHealth, type TypeId } from '@devpulse/lib';

import { WorkSession } from '../../telemetry/entities/work-session.entity';
import { TelemetryQueue } from '../../telemetry/queue/telemetry.queue';
import { User } from '../../users/entities/user.entity';

const LATENCY_THRESHOLD_MS = 100;

interface LlmRow {
  user_llm_provider: 'openrouter' | 'openai' | 'custom' | null;
  user_llm_model: string | null;
  hasKey: boolean;
}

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
      this.loadLastEvent(userId),
      this.loadQueueMetrics(),
      this.loadLlmInfo(userId),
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
      bullmq: queueMetrics
        ? {
            waiting: queueMetrics.waiting,
            active: queueMetrics.active,
            failed: queueMetrics.failed,
            status: queueMetrics.failed === 0 ? 'operational' : 'degraded',
          }
        : { waiting: 0, active: 0, failed: 0, status: 'down' },
      postgres: {
        latencyMs: latencyMs ?? 0,
        status:
          latencyMs === null
            ? 'down'
            : latencyMs < LATENCY_THRESHOLD_MS
              ? 'operational'
              : 'degraded',
      },
      llm: llmInfo
        ? {
            status: llmInfo.hasKey ? 'operational' : 'unconfigured',
            provider: llmInfo.user_llm_provider ?? null,
            model: llmInfo.user_llm_model ?? null,
          }
        : { status: 'down', provider: null, model: null },
    };
  }

  private async loadLastEvent(
    userId: TypeId<'users'>,
  ): Promise<Pick<WorkSession, 'startedAt' | 'endedAt'> | null> {
    try {
      return await this.sessionRepo.findOne({
        where: { userId },
        order: { endedAt: 'DESC' },
        select: ['startedAt', 'endedAt'],
      });
    } catch (error) {
      this.logger.warn('Last telemetry session lookup failed', error);
      return null;
    }
  }

  private async loadQueueMetrics(): Promise<{
    waiting: number;
    active: number;
    failed: number;
  } | null> {
    try {
      return await this.telemetryQueue.getQueueMetrics();
    } catch (error) {
      this.logger.warn('BullMQ metrics lookup failed', error);
      return null;
    }
  }

  private async loadLlmInfo(userId: TypeId<'users'>): Promise<LlmRow | null> {
    try {
      return (
        (await this.userRepo
          .createQueryBuilder('user')
          .select(['user.llmProvider', 'user.llmModel'])
          .addSelect('(user.openai_key IS NOT NULL)', 'hasKey')
          .where('user.id = :userId', { userId })
          .getRawOne<LlmRow>()) ?? null
      );
    } catch (error) {
      this.logger.warn('LLM configuration lookup failed', error);
      return null;
    }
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
