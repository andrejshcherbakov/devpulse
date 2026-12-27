import * as vscode from 'vscode';

import { STORAGE } from '../keys.js';
import type { StatusBarState } from '../status-bar/status-bar-state.js';
import type { TelemetryBridge } from '../telemetry/telemetry-bridge.js';

export function registerResumeTrackingCommand(
  context: vscode.ExtensionContext,
  state: StatusBarState,
  getBridge: () => TelemetryBridge | undefined,
): vscode.Disposable {
  return vscode.commands.registerCommand('devpulse.resumeTracking', async () => {
    if (!state.isPaused) return;

    await context.globalState.update(STORAGE.trackingPaused, false);
    state.setPaused(false);
    getBridge()?.resume();

    void vscode.window.showInformationMessage('DevPulse: tracking resumed.');
  });
}
