export const WORKING_TREE_STATUSES = [
  'modified',
  'added',
  'deleted',
  'renamed',
  'untracked',
  'conflicted',
] as const;

export type WorkingTreeStatus = (typeof WORKING_TREE_STATUSES)[number];

export const TOUCHED_SYMBOL_KINDS = [
  'class',
  'constructor',
  'enum',
  'function',
  'interface',
  'method',
] as const;

export type TouchedSymbolKind = (typeof TOUCHED_SYMBOL_KINDS)[number];

/** A source-code symbol name and its structural kind; never contains source code. */
export interface TouchedSymbol {
  name: string;
  kind: TouchedSymbolKind;
}

export interface WorkingTreeChange {
  path: string;
  status: WorkingTreeStatus;
}

export const TELEMETRY_EVENT_TYPES = [
  'heartbeat',
  'file_save',
  'file_switch',
  'idle_start',
  'idle_end',
  'session_end',
  'terminal_command',
  'task_run',
  'git_commit',
  'ai_interaction',
  'working_tree',
  'symbol_touch',
] as const;

export type TelemetryEventType = (typeof TELEMETRY_EVENT_TYPES)[number];

export interface TelemetryEventDto {
  type: TelemetryEventType;

  gitBranch: string | null;
  gitRemoteUrl?: string;
  filePath?: string | null;
  language?: string;
  durationMs?: number | null;
  clientTimestamp?: string;
  activityChangedAt?: string;
  machineId?: string;
  sessionId?: string;

  command?: string;
  commandCwd?: string | null;
  exitCode?: number | null;

  taskName?: string;
  taskSource?: string;

  commitHash?: string;
  commitMessage?: string;
  filesChanged?: number;
  insertions?: number;
  deletions?: number;
  filesList?: Array<string>;

  aiTool?: string;
  aiEstimated?: boolean;

  workingTreeChanges?: Array<WorkingTreeChange>;
  symbols?: Array<TouchedSymbol>;
}
