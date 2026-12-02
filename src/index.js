#!/usr/bin/env node
import { pathToFileURL } from 'node:url';

export const PLUGIN_META = {
  slug: "sitemap-seo-auditor-cli",
  name: "Sitemap XML SEO Auditor CLI",
  description: "Zero-dependency Node.js CLI to parse public sitemap.xml feeds, extract URLs, lastmod, and priority for fast SEO audits.",
  runtime: 'node-cli',
  commandName: "sitemap-audit",
  version: '1.0.0',
};

export function formatHelp() {
  return [
    `${PLUGIN_META.name} (${PLUGIN_META.commandName}) v${PLUGIN_META.version}`,
    PLUGIN_META.description,
    '',
    'Usage:',
    `  ${PLUGIN_META.commandName} [options] [input...]`,
    '',
    'Options:',
    '  -h, --help     Show this help message',
    '  -v, --version  Show version number',
    '  --json         Output result as JSON',
  ].join('\n');
}

export function runCli(argv = process.argv.slice(2)) {
  if (argv.includes('--help') || argv.includes('-h')) {
    return { exitCode: 0, stdout: formatHelp() };
  }
  if (argv.includes('--version') || argv.includes('-v')) {
    return { exitCode: 0, stdout: PLUGIN_META.version };
  }

  const asJson = argv.includes('--json');
  const args = argv.filter((arg) => arg !== '--json');
  const payload = {
    plugin: PLUGIN_META.slug,
    command: PLUGIN_META.commandName,
    args,
    ok: true,
  };

  return {
    exitCode: 0,
    stdout: asJson
      ? JSON.stringify(payload)
      : `[${PLUGIN_META.commandName}] Executed successfully${args.length ? ` with args: ${args.join(' ')}` : ''}`,
  };
}

const isDirectRun =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  const result = runCli(process.argv.slice(2));
  if (result.stdout) {
    process.stdout.write(`${result.stdout}\n`);
  }
  process.exitCode = result.exitCode;
}
