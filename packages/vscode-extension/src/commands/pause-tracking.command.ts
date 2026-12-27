import * as vscode from 'vscode';

import { STORAGE } from '../keys.js';
import type { StatusBarState } from '../status-bar/status-bar-state.js';
import type { TelemetryBridge } from '../telemetry/telemetry-bridge.js';

export function registerPauseTrackingCommand(
  context: vscode.ExtensionContext,
  state: StatusBarState,
  getBridge: () => TelemetryBridge | undefined,
): vscode.Disposable {
  return vscode.commands.registerCommand('devpulse.pauseTracking', async () => {
    if (state.isPaused) return;

    await context.globalState.update(STORAGE.trackingPaused, true);
    state.setPaused(true);
    getBridge()?.pause();

    void vscode.window.showInformationMessage('DevPulse: tracking paused.');
  });
}
