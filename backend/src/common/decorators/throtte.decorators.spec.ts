import { describe, expect, it } from '@jest/globals';

import { THROTTLER_NAMES, THROTTLER_TTL_MS } from '../config/throttler.config';

import { AuthThrottle, TelemetryThrottle } from './throtte.decorators';

import 'reflect-metadata';

const LIMIT_METADATA = 'THROTTLER:LIMIT';
const TTL_METADATA = 'THROTTLER:TTL';

const getMethod = (type: new () => object, methodName: string): object => {
  const method: unknown = Object.getOwnPropertyDescriptor(type.prototype, methodName)?.value;

  if (typeof method !== 'function') {
    throw new TypeError(`Method ${methodName} was not found`);
  }

  return method;
};

describe('throttler decorators', () => {
  it('applies the authentication limit to the configured sustained throttler', () => {
    class TestController {
      @AuthThrottle()
      public handle(): string {
        return 'ok';
      }
    }

    const handler = getMethod(TestController, 'handle');

    expect(
      Reflect.getMetadata(`${LIMIT_METADATA}${THROTTLER_NAMES.sustained}`, handler),
    ).toBe(5);
    expect(Reflect.getMetadata(`${TTL_METADATA}${THROTTLER_NAMES.sustained}`, handler)).toBe(
      THROTTLER_TTL_MS.sustained,
    );
    expect(Reflect.getMetadata(`${LIMIT_METADATA}default`, handler)).toBeUndefined();
  });

  it('applies the telemetry limit to the configured sustained throttler', () => {
    class TestController {
      @TelemetryThrottle()
      public handle(): string {
        return 'ok';
      }
    }

    const handler = getMethod(TestController, 'handle');

    expect(
      Reflect.getMetadata(`${LIMIT_METADATA}${THROTTLER_NAMES.sustained}`, handler),
    ).toBe(60);
    expect(Reflect.getMetadata(`${TTL_METADATA}${THROTTLER_NAMES.sustained}`, handler)).toBe(
      THROTTLER_TTL_MS.sustained,
    );
    expect(Reflect.getMetadata(`${LIMIT_METADATA}default`, handler)).toBeUndefined();
  });
});
