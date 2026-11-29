import { Throttle } from '@nestjs/throttler';

import { THROTTLER_NAMES, THROTTLER_TTL_MS } from '../config/throttler.config';

export const AuthThrottle = (): MethodDecorator & ClassDecorator =>
  Throttle({
    [THROTTLER_NAMES.sustained]: {
      ttl: THROTTLER_TTL_MS.sustained,
      limit: 5,
    },
  });

export const TelemetryThrottle = (): MethodDecorator & ClassDecorator =>
  Throttle({
    [THROTTLER_NAMES.sustained]: {
      ttl: THROTTLER_TTL_MS.sustained,
      limit: 60,
    },
  });

export { SkipThrottle as NoThrottle } from '@nestjs/throttler';
