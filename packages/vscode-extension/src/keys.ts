export const SECRETS = {
  apiKey: 'devpulse.apiKey',
} as const;

export const STORAGE = {
  trackingPaused: 'devpulse.trackingPaused',
  telemetryBuffer: 'devpulse.telemetryBuffer',
} as const;

export const CONFIG_NAMESPACE = 'devpulse';

export const COMMANDS = {
  setApiKey: 'devpulse.setApiKey',
  clearApiKey: 'devpulse.clearApiKey',
  showMenu: 'devpulse.showMenu',
  pauseTracking: 'devpulse.pauseTracking',
  resumeTracking: 'devpulse.resumeTracking',
  openDashboard: 'devpulse.openDashboard',
  openSessions: 'devpulse.openSessions',
  showLog: 'devpulse.showLog',
  showDiagnostics: 'devpulse.showDiagnostics',
} as const;
