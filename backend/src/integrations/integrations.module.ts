import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AnalyticsModule } from '../analytics/analytics.module';
import { ApiKeysModule } from '../api-keys/api-keys.module';
import { WorkSession } from '../telemetry/entities/work-session.entity';
import { TelemetryModule } from '../telemetry/telemetry.module';
import { User } from '../users/entities/user.entity';

import { PipelineHealthController } from './controllers/pipeline-health.controller';
import { TelemetryTodayController } from './controllers/telemetry-today.controller';
import { PipelineHealthService } from './services/pipeline-health.service';

@Module({
  imports: [
    AnalyticsModule,
    ApiKeysModule,
    TelemetryModule,
    TypeOrmModule.forFeature([WorkSession, User]),
  ],
  controllers: [PipelineHealthController, TelemetryTodayController],
  providers: [PipelineHealthService],
})
export class IntegrationsModule {}
