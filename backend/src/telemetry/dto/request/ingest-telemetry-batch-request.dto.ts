import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';

import {
  TELEMETRY_EVENT_TYPES,
  type TelemetryEventDto,
  TOUCHED_SYMBOL_KINDS,
  type TouchedSymbol,
  type TouchedSymbolKind,
  WORKING_TREE_STATUSES,
  type WorkingTreeChange,
  type WorkingTreeStatus,
} from '@devpulse/lib';

class WorkingTreeChangeItemDto implements WorkingTreeChange {
  @ApiProperty({ description: 'Workspace-relative path' })
  @IsString()
  @MaxLength(512)
  public path!: string;

  @ApiProperty({ description: 'Observed Git working-tree status', enum: WORKING_TREE_STATUSES })
  @IsIn(WORKING_TREE_STATUSES)
  public status!: WorkingTreeStatus;
}

class TouchedSymbolItemDto implements TouchedSymbol {
  @ApiProperty({ description: 'Qualified symbol name; source code is not included' })
  @IsString()
  @MaxLength(160)
  public name!: string;

  @ApiProperty({
    description: 'Structural kind reported by the VS Code language provider',
    enum: TOUCHED_SYMBOL_KINDS,
  })
  @IsIn(TOUCHED_SYMBOL_KINDS)
  public kind!: TouchedSymbolKind;
}

export class TelemetryEventItemDto implements TelemetryEventDto {
  @ApiProperty({
    description: 'Event type',
    enum: TELEMETRY_EVENT_TYPES,
  })
  @IsIn(TELEMETRY_EVENT_TYPES)
  public type!: TelemetryEventDto['type'];

  @ApiProperty({ description: 'Git branch name (e.g., main, develop)' })
  @IsString()
  @MaxLength(255)
  @IsOptional()
  public gitBranch!: string | null;

  @ApiProperty({ description: 'Git remote origin URL (e.g. github.com/org/repo.git)' })
  @IsString()
  @MaxLength(2048)
  @IsOptional()
  public gitRemoteUrl?: string;

  @ApiProperty({
    description: 'Workspace-relative file path; null clears the active editor',
    nullable: true,
    required: false,
  })
  @IsString()
  @MaxLength(512)
  @IsOptional()
  public filePath?: string | null;

  @ApiProperty({ description: 'Programming language' })
  @IsString()
  @MaxLength(64)
  @IsOptional()
  public language?: string;

  @ApiProperty({ description: 'Duration in milliseconds' })
  @IsInt()
  @Min(0)
  @IsOptional()
  public durationMs?: number | null;

  @ApiProperty({ description: 'Client timestamp' })
  @IsDateString()
  @IsOptional()
  public clientTimestamp?: string;

  @ApiProperty({
    description: 'Actual activity-state boundary when it differs from event delivery time',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  public activityChangedAt?: string;

  @ApiProperty({ description: 'VS Code machine identifier', required: false })
  @IsString()
  @MaxLength(64)
  @IsOptional()
  public machineId?: string;

  @ApiProperty({ description: 'VS Code session identifier', required: false })
  @IsString()
  @MaxLength(64)
  @IsOptional()
  public sessionId?: string;

  @ApiProperty({ description: 'Sanitized terminal command text', required: false })
  @IsString()
  @MaxLength(500)
  @IsOptional()
  public command?: string;

  @ApiProperty({ description: 'Working directory of the command', required: false })
  @IsString()
  @MaxLength(500)
  @IsOptional()
  public commandCwd?: string | null;

  @ApiProperty({ description: 'Exit code (0 = success)', required: false })
  @IsInt()
  @IsOptional()
  public exitCode?: number | null;

  @ApiProperty({ description: 'Task name from Tasks API', required: false })
  @IsString()
  @MaxLength(255)
  @IsOptional()
  public taskName?: string;

  @ApiProperty({ description: 'Task source (npm, typescript, gulp, shell, ...)', required: false })
  @IsString()
  @MaxLength(100)
  @IsOptional()
  public taskSource?: string;

  @ApiProperty({ description: 'Commit SHA', required: false })
  @IsString()
  @MaxLength(40)
  @IsOptional()
  public commitHash?: string;

  @ApiProperty({ description: 'Commit message subject', required: false })
  @IsString()
  @MaxLength(500)
  @IsOptional()
  public commitMessage?: string;

  @ApiProperty({
    description: 'Files changed in commit (full count, may exceed filesList length)',
    required: false,
  })
  @IsInt()
  @Min(0)
  @IsOptional()
  public filesChanged?: number;

  @ApiProperty({ description: 'Lines inserted', required: false })
  @IsInt()
  @IsOptional()
  public insertions?: number;

  @ApiProperty({ description: 'Lines deleted', required: false })
  @IsInt()
  @IsOptional()
  public deletions?: number;

  @ApiProperty({ description: 'List of changed files', required: false })
  @IsArray()
  @ArrayMaxSize(100)
  @IsString({ each: true })
  @MaxLength(512, { each: true })
  @IsOptional()
  public filesList?: Array<string>;

  @ApiProperty({ description: 'Specific AI tool used (copilot, claude, etc.)', required: false })
  @IsString()
  @MaxLength(64)
  @IsOptional()
  public aiTool?: string;

  @ApiProperty({
    description: 'Whether AI interaction is estimated (heuristic-based)',
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  public aiEstimated?: boolean;

  @ApiProperty({
    description: 'Latest observed uncommitted Git changes; an empty list means a clean tree',
    type: [WorkingTreeChangeItemDto],
    required: false,
  })
  @IsArray()
  @ArrayMaxSize(100)
  @ValidateNested({ each: true })
  @Type(() => WorkingTreeChangeItemDto)
  @IsOptional()
  public workingTreeChanges?: Array<WorkingTreeChangeItemDto>;

  @ApiProperty({
    description:
      'Touched source-code symbols and their structural kinds; source code is not included',
    type: [TouchedSymbolItemDto],
    required: false,
  })
  @IsArray()
  @ArrayMaxSize(20)
  @ValidateNested({ each: true })
  @Type(() => TouchedSymbolItemDto)
  @IsOptional()
  public symbols?: Array<TouchedSymbolItemDto>;
}

export class IngestTelemetryBatchRequestDto {
  @IsArray()
  @ArrayMaxSize(200)
  @ValidateNested({ each: true })
  @Type(() => TelemetryEventItemDto)
  public events!: Array<TelemetryEventItemDto>;

  @ApiProperty({
    description:
      'Client-stable id for idempotent retries. The VS Code extension always sends this. If omitted, BullMQ assigns a new job id and retries of the same payload can duplicate.',
    required: false,
  })
  @IsString()
  @MaxLength(128)
  @IsOptional()
  public batchId?: string;
}
