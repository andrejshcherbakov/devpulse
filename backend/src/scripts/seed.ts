/* eslint-disable no-console */

import { faker } from '@faker-js/faker';
import { formatInTimeZone, fromZonedTime } from 'date-fns-tz';
import { DataSource, type EntityManager } from 'typeorm';

import { env } from '@devpulse/env/api';
import { typeIdGenerator, type WorkingTreeChange } from '@devpulse/lib';

import { ApiKey } from '../api-keys/entities/api-key.entity';
import { Project } from '../projects/entities/project.entity';
import { TelemetryEvent } from '../telemetry/entities/telemetry-event.entity';
import { WorkSession, WorkSessionStatus } from '../telemetry/entities/work-session.entity';
import { User } from '../users/entities/user.entity';
import { UserEncryption } from '../users/entities/user-encryption.entity';
import { WorklogEntry } from '../worklog/entities/worklog-entry.entity';

import 'reflect-metadata';

const SEED_TIMEZONE = 'Europe/Warsaw';
const SEED_RANDOM_VALUE = 20_261_129;
const SEED_HOURLY_RATE = 120;
const MINUTE_MS = 60_000;

interface CommandTemplate {
  command: string;
  kind: 'build' | 'git' | 'lint' | 'test';
  failureChance: number;
  minDurationMs: number;
  maxDurationMs: number;
}

interface ProjectTemplate {
  name: string;
  remote: string;
  weight: number;
  branches: Array<string>;
  languages: Array<string>;
  files: Array<string>;
  symbols: Partial<Record<string, Array<string>>>;
  commands: Array<CommandTemplate>;
  commitMessages: Array<string>;
}

interface SeedProject {
  entity: Project;
  template: ProjectTemplate;
}

const PROJECT_TEMPLATES: Array<ProjectTemplate> = [
  {
    name: 'DevPulse',
    remote: 'github.com/andrejshcherbakov/devpulse.git',
    weight: 62,
    branches: [
      'dev',
      'feat/dashboard-localization',
      'feat/worklog-context',
      'refactor/analytics-modules',
      'fix/telemetry-buffer',
    ],
    languages: ['TypeScript', 'TSX', 'SQL', 'CSS'],
    files: [
      'backend/src/analytics/services/analytics.service.ts',
      'backend/src/telemetry/services/telemetry.service.ts',
      'backend/src/worklog/services/day-facts.service.ts',
      'packages/web/src/features/analytics/components/dashboard-view.tsx',
      'packages/web/src/features/worklog/components/ai-worklog-card.tsx',
      'packages/vscode-extension/src/extension.ts',
      'packages/vscode-extension/src/telemetry/telemetry-buffer-store.ts',
      'backend/src/db/migrations/1760000000000-CreateTelemetryTables.ts',
    ],
    symbols: {
      'backend/src/analytics/services/analytics.service.ts': [
        'AnalyticsService',
        'getTimeseries',
        'getBranchesDistribution',
      ],
      'backend/src/worklog/services/day-facts.service.ts': [
        'DayFactsService',
        'collect',
        'buildFacts',
      ],
      'packages/vscode-extension/src/extension.ts': ['activate', 'enqueue', 'flush'],
      'packages/web/src/features/analytics/components/dashboard-view.tsx': ['DashboardView'],
    },
    commands: [
      {
        command: 'pnpm typecheck',
        kind: 'build',
        failureChance: 0.08,
        minDurationMs: 8000,
        maxDurationMs: 24_000,
      },
      {
        command: 'pnpm lint',
        kind: 'lint',
        failureChance: 0.12,
        minDurationMs: 5000,
        maxDurationMs: 18_000,
      },
      {
        command: 'pnpm --filter backend test',
        kind: 'test',
        failureChance: 0.1,
        minDurationMs: 6000,
        maxDurationMs: 30_000,
      },
      {
        command: 'git status',
        kind: 'git',
        failureChance: 0,
        minDurationMs: 20,
        maxDurationMs: 100,
      },
    ],
    commitMessages: [
      'feat: add dashboard activity breakdown',
      'fix: preserve telemetry events while offline',
      'refactor: separate analytics integrations',
      'test: cover worklog facts builder',
      'docs: update extension setup guide',
      'feat: localize dashboard copy',
    ],
  },
  {
    name: 'InvoiceFlow',
    remote: 'github.com/andrejshcherbakov/invoice-flow.git',
    weight: 24,
    branches: ['main', 'feat/pdf-export', 'feat/payment-reminders', 'fix/vat-rounding'],
    languages: ['TypeScript', 'TSX', 'SQL'],
    files: [
      'src/modules/invoices/invoice.service.ts',
      'src/modules/invoices/invoice.controller.ts',
      'src/components/invoices/invoice-form.tsx',
      'src/components/reports/revenue-chart.tsx',
      'src/db/schema.ts',
      'src/lib/currency.ts',
    ],
    symbols: {
      'src/modules/invoices/invoice.service.ts': ['InvoiceService', 'createInvoice'],
      'src/lib/currency.ts': ['formatCurrency', 'calculateVat'],
    },
    commands: [
      {
        command: 'pnpm test',
        kind: 'test',
        failureChance: 0.09,
        minDurationMs: 4000,
        maxDurationMs: 18_000,
      },
      {
        command: 'pnpm build',
        kind: 'build',
        failureChance: 0.06,
        minDurationMs: 12_000,
        maxDurationMs: 35_000,
      },
      {
        command: 'git status',
        kind: 'git',
        failureChance: 0,
        minDurationMs: 20,
        maxDurationMs: 100,
      },
    ],
    commitMessages: [
      'feat: generate invoice PDF',
      'fix: round VAT totals consistently',
      'feat: add overdue payment reminder',
      'test: cover invoice calculations',
    ],
  },
  {
    name: 'Portfolio',
    remote: 'github.com/andrejshcherbakov/portfolio.git',
    weight: 14,
    branches: ['main', 'feat/project-gallery', 'chore/content-update'],
    languages: ['TSX', 'TypeScript', 'CSS'],
    files: [
      'src/app/page.tsx',
      'src/app/projects/page.tsx',
      'src/components/project-card.tsx',
      'src/components/contact-form.tsx',
      'src/styles/globals.css',
    ],
    symbols: {
      'src/app/page.tsx': ['HomePage'],
      'src/components/project-card.tsx': ['ProjectCard'],
    },
    commands: [
      {
        command: 'pnpm build',
        kind: 'build',
        failureChance: 0.05,
        minDurationMs: 8000,
        maxDurationMs: 25_000,
      },
      {
        command: 'pnpm lint',
        kind: 'lint',
        failureChance: 0.08,
        minDurationMs: 3000,
        maxDurationMs: 12_000,
      },
      {
        command: 'git status',
        kind: 'git',
        failureChance: 0,
        minDurationMs: 20,
        maxDurationMs: 100,
      },
    ],
    commitMessages: [
      'feat: add project gallery',
      'style: refine responsive layout',
      'content: update project descriptions',
    ],
  },
];

const AppDataSource = new DataSource({
  type: 'postgres',
  url: env.DATABASE_URL,
  entities: [User, UserEncryption, WorkSession, Project, ApiKey, TelemetryEvent, WorklogEntry],
  synchronize: false,
  logging: false,
});

function dateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function dateKeysForYear(year: number, lastDate: string): Array<string> {
  const result: Array<string> = [];
  const current = new Date(Date.UTC(year, 0, 1));
  const end = new Date(`${lastDate}T00:00:00.000Z`);

  while (current <= end) {
    result.push(dateKey(current));
    current.setUTCDate(current.getUTCDate() + 1);
  }
  return result;
}

function seedEndDate(year: number): string {
  const configured = process.env.SEED_END_DATE?.trim();
  if (configured) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(configured) || !configured.startsWith(`${String(year)}-`)) {
      throw new Error('SEED_END_DATE must use YYYY-MM-DD and belong to SEED_YEAR.');
    }
    return configured;
  }

  const today = formatInTimeZone(new Date(), SEED_TIMEZONE, 'yyyy-MM-dd');
  const currentYear = Number.parseInt(today.slice(0, 4), 10);
  if (year < currentYear) return `${String(year)}-12-31`;
  if (year > currentYear) throw new Error('SEED_YEAR cannot be in the future.');

  const yesterday = new Date(`${today}T00:00:00.000Z`);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  return dateKey(yesterday);
}

function shouldCreateActivity(key: string, endKey: string): boolean {
  const day = new Date(`${key}T00:00:00.000Z`).getUTCDay();
  const isWeekend = day === 0 || day === 6;
  const daysFromEnd = Math.round(
    (Date.parse(`${endKey}T00:00:00.000Z`) - Date.parse(`${key}T00:00:00.000Z`)) /
      (24 * 60 * MINUTE_MS),
  );

  if (key.endsWith('-12-24') || key.endsWith('-12-25') || key.endsWith('-01-01')) return false;
  if (key.slice(5) >= '07-20' && key.slice(5) <= '08-02') return false;

  const chance = daysFromEnd <= 14 ? (isWeekend ? 0.35 : 0.92) : isWeekend ? 0.16 : 0.78;
  return faker.number.float({ min: 0, max: 1 }) < chance;
}

function weightedProject(): ProjectTemplate {
  const roll = faker.number.int({ min: 1, max: 100 });
  let current = 0;
  for (const project of PROJECT_TEMPLATES) {
    current += project.weight;
    if (roll <= current) return project;
  }
  return PROJECT_TEMPLATES[0];
}

function allocateSeconds(total: number, names: Array<string>): Record<string, number> {
  if (names.length === 0 || total <= 0) return {};
  const weights = names.map(() => faker.number.int({ min: 1, max: 10 }));
  const weightSum = weights.reduce((sum, value) => sum + value, 0);
  let remaining = total;

  return Object.fromEntries(
    names.map((name, index) => {
      const seconds =
        index === names.length - 1
          ? remaining
          : Math.max(1, Math.floor((total * (weights[index] ?? 1)) / weightSum));
      remaining -= seconds;
      return [name, seconds];
    }),
  );
}

function uniqueSample(values: Array<string>, count: number): Array<string> {
  return faker.helpers.arrayElements(values, Math.min(count, values.length));
}

function createTerminalCommands(
  template: ProjectTemplate,
  startedAt: Date,
): WorkSession['terminalCommands'] {
  const count = faker.number.int({ min: 0, max: 4 });
  return Array.from({ length: count }, (_, index) => {
    const item = faker.helpers.arrayElement(template.commands);
    const failed = faker.number.float({ min: 0, max: 1 }) < item.failureChance;
    return {
      command: item.command,
      cwd: `/workspace/${template.name.toLowerCase()}`,
      exitCode: failed ? 1 : 0,
      durationMs: faker.number.int({ min: item.minDurationMs, max: item.maxDurationMs }),
      kind: item.kind,
      timestamp: new Date(startedAt.getTime() + (index + 1) * 8 * MINUTE_MS).toISOString(),
    };
  });
}

function createCommits(
  template: ProjectTemplate,
  startedAt: Date,
  aiAssisted: boolean,
): WorkSession['commits'] {
  if (faker.number.float({ min: 0, max: 1 }) > 0.42) return [];
  return Array.from({ length: faker.number.int({ min: 1, max: 2 }) }, (_, index) => {
    const filesList = uniqueSample(template.files, faker.number.int({ min: 1, max: 5 }));
    const insertions = faker.number.int({ min: aiAssisted ? 35 : 12, max: aiAssisted ? 180 : 95 });
    const deletions = faker.number.int({ min: 2, max: Math.max(8, Math.floor(insertions * 0.55)) });
    return {
      hash: faker.string.hexadecimal({ length: 12, prefix: '' }).toLowerCase(),
      message: faker.helpers.arrayElement(template.commitMessages),
      filesChanged: filesList.length,
      insertions,
      deletions,
      filesList,
      timestamp: new Date(startedAt.getTime() + (index + 1) * 25 * MINUTE_MS).toISOString(),
    };
  });
}

function createWorkingTreeChanges(template: ProjectTemplate): Array<WorkingTreeChange> | null {
  if (faker.number.float({ min: 0, max: 1 }) > 0.62) return null;
  return uniqueSample(template.files, faker.number.int({ min: 1, max: 3 })).map((path) => ({
    path,
    status: faker.helpers.arrayElement(['modified', 'added', 'untracked'] as const),
  }));
}

function createTouchedSymbols(
  template: ProjectTemplate,
  activeFiles: Array<string>,
): Record<string, Array<string>> {
  const result: Record<string, Array<string>> = {};
  for (const file of activeFiles) {
    const candidates = template.symbols[file];
    if (candidates && faker.number.float({ min: 0, max: 1 }) < 0.55) {
      result[file] = uniqueSample(candidates, faker.number.int({ min: 1, max: 2 }));
    }
  }
  return result;
}

async function resolveSeedUser(manager: EntityManager): Promise<User> {
  const repo = manager.getRepository(User);
  const requestedEmail = process.env.SEED_USER_EMAIL?.trim().toLowerCase();
  if (requestedEmail) {
    const user = await repo.findOne({ where: { email: requestedEmail } });
    if (!user) {
      throw new Error(
        `User ${requestedEmail} was not found. Register this account first, then run the seed again.`,
      );
    }
    return user;
  }

  const users = await repo.find({ order: { createdAt: 'ASC' }, take: 2 });
  if (users.length === 0) {
    throw new Error('No user found. Register an account in the web app before running the seed.');
  }
  if (users.length > 1) {
    throw new Error('More than one user exists. Set SEED_USER_EMAIL to choose the target account.');
  }
  return users[0];
}

async function clearDemoActivity(manager: EntityManager, user: User): Promise<void> {
  await manager.getRepository(WorklogEntry).delete({ userId: user.id });
  await manager.getRepository(TelemetryEvent).delete({ userId: user.id });
  await manager.getRepository(WorkSession).delete({ userId: user.id });
  await manager.getRepository(Project).delete({ userId: user.id });
}

async function createProjects(manager: EntityManager, user: User): Promise<Array<SeedProject>> {
  const repo = manager.getRepository(Project);
  const saved = await repo.save(
    PROJECT_TEMPLATES.map((template) =>
      repo.create({
        id: typeIdGenerator('projects'),
        name: template.name,
        gitRemoteUrl: template.remote,
        user,
        userId: user.id,
      }),
    ),
  );
  return saved.map((entity, index) => ({
    entity,
    template: PROJECT_TEMPLATES[index] ?? PROJECT_TEMPLATES[0],
  }));
}

function createSessions(
  user: User,
  projects: Array<SeedProject>,
  year: number,
  endKey: string,
): Array<WorkSession> {
  const sessions: Array<WorkSession> = [];
  const byName = new Map(projects.map((project) => [project.template.name, project]));

  for (const key of dateKeysForYear(year, endKey)) {
    if (!shouldCreateActivity(key, endKey)) continue;
    const sessionsToday = faker.helpers.arrayElement([1, 2, 2, 2, 3]);
    let startMinute = faker.number.int({ min: 8 * 60, max: 10 * 60 + 30 });

    for (let index = 0; index < sessionsToday; index++) {
      const template = weightedProject();
      const project = byName.get(template.name);
      if (!project) continue;

      const activeMinutes = faker.number.int({ min: 38, max: 128 });
      const idleMinutes = faker.number.int({ min: 4, max: 28 });
      const hour = Math.floor(startMinute / 60);
      const minute = startMinute % 60;
      const startedAt = fromZonedTime(
        `${key}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00`,
        SEED_TIMEZONE,
      );
      const endedAt = new Date(startedAt.getTime() + (activeMinutes + idleMinutes) * MINUTE_MS);
      const activeSeconds = activeMinutes * 60;
      const aiAssisted = faker.number.float({ min: 0, max: 1 }) < 0.38;
      const languages = uniqueSample(template.languages, faker.number.int({ min: 1, max: 2 }));
      const activeFiles = uniqueSample(template.files, faker.number.int({ min: 2, max: 5 }));
      const attributedSeconds = Math.floor(
        activeSeconds * faker.number.float({ min: 0.74, max: 0.96 }),
      );
      const commands = createTerminalCommands(template, startedAt);
      const commits = createCommits(template, startedAt, aiAssisted);
      const session = new WorkSession();

      session.id = typeIdGenerator('workSessions');
      session.user = user;
      session.userId = user.id;
      session.project = project.entity;
      session.projectId = project.entity.id;
      session.gitBranch = faker.helpers.arrayElement(template.branches);
      session.startedAt = startedAt;
      session.endedAt = endedAt;
      session.activeSeconds = activeSeconds;
      session.idleSeconds = idleMinutes * 60;
      session.focusScore = faker.number.int({ min: 64, max: 96 });
      session.earnedMoney = Number(((activeSeconds / 3600) * user.hourlyRate).toFixed(2));
      session.status = WorkSessionStatus.CLOSED;
      session.primaryLanguage = languages[0];
      session.languageSeconds = allocateSeconds(activeSeconds, languages);
      session.currentLanguage = session.primaryLanguage;
      session.fileSeconds = allocateSeconds(attributedSeconds, activeFiles);
      session.currentFilePath = activeFiles[0] ?? null;
      session.machineId = 'demo-macbook';
      session.commandsRun = commands.length;
      session.failedCommands = commands.filter((command) => command.exitCode !== 0).length;
      session.terminalCommands = commands;
      session.commitsCount = commits.length;
      session.commits = commits;
      session.workingTreeChanges = createWorkingTreeChanges(template);
      session.touchedSymbols = createTouchedSymbols(template, activeFiles);
      session.aiAssisted = aiAssisted;
      session.aiInteractionsCount = aiAssisted ? faker.number.int({ min: 2, max: 14 }) : 0;

      sessions.push(session);
      startMinute += activeMinutes + idleMinutes + faker.number.int({ min: 25, max: 75 });
    }
  }
  return sessions;
}

async function runSeed(): Promise<void> {
  console.log('Starting DevPulse demo data seed...');
  try {
    await AppDataSource.initialize();
    const year = Number.parseInt(process.env.SEED_YEAR ?? String(new Date().getFullYear()), 10);
    if (!Number.isInteger(year) || year < 2020) {
      throw new Error('SEED_YEAR must be a valid year, for example 2026.');
    }

    const endKey = seedEndDate(year);
    faker.seed(SEED_RANDOM_VALUE + year);

    await AppDataSource.transaction(async (manager) => {
      const user = await resolveSeedUser(manager);
      user.timezone = SEED_TIMEZONE;
      user.hourlyRate = SEED_HOURLY_RATE;
      user.currency = 'PLN';
      await manager.getRepository(User).save(user);

      console.log(`Replacing activity for ${user.email}...`);
      await clearDemoActivity(manager, user);
      const projects = await createProjects(manager, user);
      const sessions = createSessions(user, projects, year, endKey);
      await manager.getRepository(WorkSession).save(sessions, { chunk: 100 });

      const activeDays = new Set(
        sessions.map((session) => formatInTimeZone(session.startedAt, SEED_TIMEZONE, 'yyyy-MM-dd')),
      ).size;
      const activeHours = sessions.reduce((sum, session) => sum + session.activeSeconds, 0) / 3600;
      console.log(`Created ${String(projects.length)} projects.`);
      console.log(
        `Created ${String(sessions.length)} sessions across ${String(activeDays)} active days.`,
      );
      console.log(`Seeded ${activeHours.toFixed(1)} active hours through ${endKey}.`);
    });
    console.log('DevPulse demo data is ready.');
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Seeder failed: ${message}`);
    process.exitCode = 1;
  } finally {
    if (AppDataSource.isInitialized) await AppDataSource.destroy();
  }
}

void runSeed();
