import { describe, expect, it, jest } from '@jest/globals';

import { type IntegrationsAnalyticsService } from '../../analytics/services/integrations-analytics.service';
import { User } from '../../users/entities/user.entity';

import { TelemetryTodayController } from './telemetry-today.controller';

describe(TelemetryTodayController.name, () => {
  it('delegates today metrics to the analytics read service', async () => {
    const summary = {
      date: '2026-11-28',
      timezone: 'Europe/Warsaw',
      currency: 'PLN',
      totalActiveSeconds: 7200,
      formattedTime: '2h 0m',
      totalEarnedMoney: 100,
      averageFocusScore: 85,
      sessionsCount: 3,
    };
    const getTodaySummary = jest.fn((_user: User) => Promise.resolve(summary));
    const analytics = { getTodaySummary } as unknown as IntegrationsAnalyticsService;
    const controller = new TelemetryTodayController(analytics);
    const user = Object.assign(new User(), {
      id: 'u_user123',
      timezone: 'Europe/Warsaw',
      currency: 'PLN',
    });

    await expect(controller.getToday(user)).resolves.toEqual(summary);
    expect(getTodaySummary).toHaveBeenCalledWith(user);
  });
});
