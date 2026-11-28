import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { type PipelineHealth } from '@devpulse/lib';

import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { type AuthenticatedUser } from '../../auth/interfaces/jwt-payload.interface';
import { PipelineHealthService } from '../services/pipeline-health.service';

@ApiTags('Analytics')
@ApiBearerAuth()
@Controller('analytics')
@UseGuards(JwtAuthGuard)
export class PipelineHealthController {
  constructor(private readonly pipelineHealth: PipelineHealthService) {}

  @Get('pipeline-health')
  @ApiOperation({ summary: 'Real-time status of telemetry pipeline components' })
  public getPipelineHealth(@CurrentUser() user: AuthenticatedUser): Promise<PipelineHealth> {
    return this.pipelineHealth.getForUser(user.id);
  }
}
