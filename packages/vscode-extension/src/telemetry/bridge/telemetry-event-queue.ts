import { randomUUID } from 'node:crypto';

import type * as vscode from 'vscode';

import type { TelemetryEventDto } from '@devpulse/lib';

import {
  type BufferedTelemetryBatch,
  limitBufferState,
  TelemetryBufferStore,
} from '../buffer-store.js';

/**
 * Owns the durable telemetry queue. Network delivery deliberately remains in
 * TelemetryBridge, which decides when it is safe to send and how to report
 * failures to the UI.
 */
export class TelemetryEventQueue {
  private readonly store: TelemetryBufferStore;
  private queue: Array<TelemetryEventDto> = [];
  private inflight: BufferedTelemetryBatch | null = null;
  private generation = 0;
  private savePromise: Promise<void> = Promise.resolve();

  constructor(storage: vscode.Memento, private readonly log?: vscode.LogOutputChannel) {
    this.store = new TelemetryBufferStore(storage, log);
  }

  public get count(): number {
    return (this.inflight?.events.length ?? 0) + this.queue.length;
  }

  public get hasEvents(): boolean {
    return this.inflight !== null || this.queue.length > 0;
  }

  public get queuedCount(): number {
    return this.queue.length;
  }

  public get bufferGeneration(): number {
    return this.generation;
  }

  public load(): void {
    const state = this.store.load();
    this.queue = state.queue;
    this.inflight = state.inflight;
  }

  public enqueue(event: TelemetryEventDto): void {
    this.queue.push(event);
    this.enforceLimit();
    void this.persist();
  }

  public async takeNextBatch(maxSize: number): Promise<BufferedTelemetryBatch | null> {
    if (this.inflight !== null) return this.inflight;
    if (this.queue.length === 0) return null;

    this.inflight = {
      batchId: randomUUID(),
      events: this.queue.splice(0, maxSize),
    };
    await this.persist();
    return this.inflight;
  }

  public acknowledge(batch: BufferedTelemetryBatch): boolean {
    if (this.inflight?.batchId !== batch.batchId) return false;
    this.inflight = null;
    void this.persist();
    return true;
  }

  public discard(batch: BufferedTelemetryBatch): number {
    if (this.inflight?.batchId !== batch.batchId) return 0;
    const dropped = this.inflight.events.length;
    this.inflight = null;
    void this.persist();
    return dropped;
  }

  public async clear(): Promise<void> {
    this.generation += 1;
    this.queue = [];
    this.inflight = null;
    await this.savePromise;
    await this.store.clear();
  }

  public waitForPersistence(): Promise<void> {
    return this.savePromise;
  }

  private enforceLimit(): void {
    const limited = limitBufferState({ queue: this.queue, inflight: this.inflight });
    if (limited.dropped === 0) return;

    this.queue = limited.state.queue;
    this.inflight = limited.state.inflight;
    this.log?.warn(`Buffer overflow: dropped ${String(limited.dropped)} oldest queued events`);
  }

  private persist(): Promise<void> {
    const snapshot = {
      queue: [...this.queue],
      inflight:
        this.inflight === null
          ? null
          : { batchId: this.inflight.batchId, events: [...this.inflight.events] },
    };

    this.savePromise = this.savePromise
      .then(() => this.store.save(snapshot))
      .catch((error: unknown) => {
        this.log?.error(`buffer save failed: ${String(error)}`);
      });

    return this.savePromise;
  }
}
