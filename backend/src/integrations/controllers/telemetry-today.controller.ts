import { Controller, Get, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';

import { GetIntegrationTodayResponseDto } from '../../analytics/dto/response/get-integration-today-response.dto';
import { IntegrationsAnalyticsService } from '../../analytics/services/integrations-analytics.service';
import { RequireScopes } from '../../api-keys/decorators/require-scopes.decorator';
import { ApiKeyScope } from '../../api-keys/enums/api-key.enums';
import { ApiKeyGuard } from '../../api-keys/guards/api-key.guard';
import { ScopesGuard } from '../../api-keys/guards/scopes.guard';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { User } from '../../users/entities/user.entity';

@ApiTags('Telemetry')
@Controller('telemetry')
export class TelemetryTodayController {
  constructor(private readonly analytics: IntegrationsAnalyticsService) {}

  @Get('today')
  @UseGuards(ApiKeyGuard, ScopesGuard)
  @RequireScopes(ApiKeyScope.TELEMETRY_WRITE)
  @HttpCode(HttpStatus.OK)
  @ApiSecurity('ApiKeyAuth', [ApiKeyScope.TELEMETRY_WRITE])
  @ApiOperation({ summary: 'Get today metrics for VS Code status bar' })
  @ApiResponse({ status: HttpStatus.OK, type: GetIntegrationTodayResponseDto })
  public getToday(@CurrentUser() user: User): Promise<GetIntegrationTodayResponseDto> {
    return this.analytics.getTodaySummary(user);
  }
}
