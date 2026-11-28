import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  HttpCode,
  HttpStatus,
  Logger,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { RequireScopes } from '../../api-keys/decorators/require-scopes.decorator';
import { ApiKeyScope } from '../../api-keys/enums/api-key.enums';
import { ApiKeyGuard } from '../../api-keys/guards/api-key.guard';
import { ScopesGuard } from '../../api-keys/guards/scopes.guard';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { type AuthenticatedUser } from '../../auth/interfaces/jwt-payload.interface';
import { TelemetryThrottle } from '../../common/decorators/throtte.decorators';
import { User } from '../../users/entities/user.entity';
import {
  SESSION_GAP_MS,
  SESSIONS_DEFAULT_LIMIT,
  SESSIONS_MAX_LIMIT,
} from '../constants/telemetry.constants';
import { IngestTelemetryBatchRequestDto } from '../dto/request/ingest-telemetry-batch-request.dto';
import { IngestTelemetryBatchResponseDto } from '../dto/response/ingest-telemetry-batch-response.dto';
import { WorkSessionDetailDto } from '../dto/response/work-session-detail.dto';
import { WorkSessionSummaryDto } from '../dto/response/work-session-summary.dto';
import { WorkSession, WorkSessionStatus } from '../entities/work-session.entity';
import { TelemetryQueue } from '../queue/telemetry.queue';

@ApiTags('Telemetry')
@Controller('telemetry')
export class TelemetryController {
  private readonly logger = new Logger(TelemetryController.name);

  constructor(
    private readonly telemetryQueue: TelemetryQueue,
    @InjectRepository(WorkSession)
    private readonly sessionRepo: Repository<WorkSession>,
  ) {}

  @Post('events/batch')
  @UseGuards(ApiKeyGuard, ScopesGuard)
  @RequireScopes(ApiKeyScope.TELEMETRY_WRITE)
  @TelemetryThrottle()
  @HttpCode(HttpStatus.OK)
  @ApiSecurity('ApiKeyAuth', [ApiKeyScope.TELEMETRY_WRITE])
  @ApiOperation({ summary: 'Ingest batch of telemetry events from VS Code extension' })
  @ApiResponse({ status: HttpStatus.OK, type: IngestTelemetryBatchResponseDto })
  public async ingestBatch(
    @CurrentUser() user: User,
    @Body() dto: IngestTelemetryBatchRequestDto,
  ): Promise<IngestTelemetryBatchResponseDto> {
    this.logger.debug(`Received ${String(dto.events.length)} events from user ${user.id}`);

    await this.telemetryQueue.addEventsJob(user.id, dto.events, dto.batchId);

    return {
      success: true,
      processedCount: dto.events.length,
      message: 'Telemetry batch queued for background processing',
    };
  }

  @Get('sessions')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user work sessions, newest first' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'projectId', required: false, type: String })
  @ApiQuery({
    name: 'minActiveSeconds',
    required: false,
    type: Number,
    description: 'Leave out sessions with less active time than this',
  })
  @ApiResponse({ status: HttpStatus.OK, type: [WorkSessionSummaryDto] })
  public async getSessions(
    @CurrentUser() user: AuthenticatedUser,
    @Query('limit', new DefaultValuePipe(SESSIONS_DEFAULT_LIMIT), ParseIntPipe) limit: number,
    @Query('minActiveSeconds', new DefaultValuePipe(0), ParseIntPipe) minActiveSeconds: number,
    @Query('projectId') projectId?: string,
  ): Promise<Array<WorkSessionSummaryDto>> {
    const query = this.sessionRepo
      .createQueryBuilder('session')
      .leftJoinAndSelect('session.project', 'project')
      .where('session.userId = :userId', { userId: user.id })
      .orderBy('session.startedAt', 'DESC')
      .take(Math.min(Math.max(limit, 1), SESSIONS_MAX_LIMIT));

    if (projectId) {
      query.andWhere('session.projectId = :projectId', { projectId });
    }

    if (minActiveSeconds > 0) {
      query.andWhere('session.activeSeconds >= :minActiveSeconds', { minActiveSeconds });
    }

    const sessions = await query.getMany();
    const now = Date.now();

    return sessions.map((session) => this.toSummary(session, now));
  }

  @Get('sessions/:id')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get detailed information about a specific session' })
  @ApiResponse({ status: HttpStatus.OK, type: WorkSessionDetailDto })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Session not found' })
  public async getSessionDetail(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id') id: string,
  ): Promise<WorkSessionDetailDto> {
    const session = await this.sessionRepo
      .createQueryBuilder('session')
      .leftJoinAndSelect('session.project', 'project')
      .where('session.id = :id', { id })
      .andWhere('session.userId = :userId', { userId: user.id })
      .getOne();

    if (!session) {
      throw new NotFoundException('Session not found');
    }

    return {
      id: session.id,
      projectName: session.project?.name ?? null,
      gitBranch: session.gitBranch,
      startedAt: session.startedAt.toISOString(),
      endedAt: session.endedAt?.toISOString() ?? null,
      activeSeconds: session.activeSeconds,
      idleSeconds: session.idleSeconds,
      focusScore: Math.round(session.focusScore),
      earnedMoney: session.earnedMoney,
      primaryLanguage: session.primaryLanguage,
      languageSeconds: session.languageSeconds,
      commandsRun: session.commandsRun,
      failedCommands: session.failedCommands,
      terminalCommands: session.terminalCommands,
      status: session.status,
      commitsCount: session.commitsCount,
      commits: session.commits,
    };
  }

  private toSummary(session: WorkSession, now: number): WorkSessionSummaryDto {
    const lastEventAt = session.endedAt ?? session.startedAt;

    return {
      id: session.id,
      startedAt: session.startedAt.toISOString(),
      endedAt: lastEventAt.toISOString(),
      projectName: session.project?.name ?? 'Unknown Project',
      gitBranch: session.gitBranch,
      durationSeconds: session.activeSeconds,
      focusScore: Math.round(session.focusScore),
      earnedMoney: session.earnedMoney,
      primaryLanguage: session.primaryLanguage,
      status: session.status,
      isLive:
        session.status === WorkSessionStatus.ACTIVE && now - lastEventAt.getTime() < SESSION_GAP_MS,
    };
  }
}
