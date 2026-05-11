#!/usr/bin/env node
/**
 * PreToolUse security hook — blocks terminal commands that reference paths
 * outside the workspace folder.
 *
 * Reads JSON from stdin, inspects the command string, and denies execution
 * if any argument resolves to a path outside the workspace root.
 */

import { readFileSync } from 'fs';
import { resolve, normalize } from 'path';

// Dangerous commands that operate on the filesystem
const RESTRICTED_COMMANDS = [
  'rm', 'rm.exe',
  'del', 'rmdir', 'rd',
  'cp', 'copy',
  'mv', 'move',
  'touch',
  'mkdir', 'md',
  'cd',
  'cat',
  'write-output', 'out-file', 'set-content', 'add-content',
  'new-item', 'remove-item', 'copy-item', 'move-item',
  'rename-item',
];

// Patterns that indicate an attempt to escape the workspace
const ESCAPE_PATTERNS = [
  /\.\.[/\\]/,           // ../  or ..\
  /^[a-zA-Z]:[/\\]/,    // absolute Windows path like C:\
  /^\/(?!workspaceFolder)/, // absolute Unix path
  /~[/\\]/,              // home directory reference
  /%USERPROFILE%/i,
  /%APPDATA%/i,
  /%TEMP%/i,
  /\$HOME/,
  /\$TMPDIR/,
];

function isOutsideWorkspace(commandStr) {
  if (!commandStr) return false;
  const lower = commandStr.toLowerCase().trim();

  // Check if the command itself is a restricted filesystem command
  const firstToken = lower.split(/\s+/)[0].replace(/^['"]+|['"]+$/g, '');
  const isRestricted = RESTRICTED_COMMANDS.some(
    (cmd) => firstToken === cmd || firstToken.endsWith(`/${cmd}`) || firstToken.endsWith(`\\${cmd}`)
  );

  if (!isRestricted) return false;

  // Check all tokens for escape patterns
  const tokens = commandStr.split(/\s+/);
  for (const token of tokens) {
    for (const pattern of ESCAPE_PATTERNS) {
      if (pattern.test(token)) {
        return { blocked: true, reason: `Argumentum workspace-en kívülre mutat: "${token}"` };
      }
    }
  }

  return false;
}

try {
  const raw = readFileSync(process.stdin.fd, 'utf-8');
  const input = JSON.parse(raw);

  // Extract command from tool input (run_in_terminal or similar)
  const toolName = input?.tool_name ?? '';
  const command =
    input?.tool_input?.command ??
    input?.tool_input?.cmd ??
    '';

  // Only inspect terminal/shell tools
  const shellTools = ['run_in_terminal', 'bash', 'shell', 'execute_command', 'computer'];
  if (!shellTools.some((t) => toolName.toLowerCase().includes(t))) {
    process.stdout.write(JSON.stringify({ continue: true }));
    process.exit(0);
  }

  const violation = isOutsideWorkspace(command);

  if (violation) {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: 'PreToolUse',
          permissionDecision: 'deny',
          permissionDecisionReason: `Biztonsági hook blokkolta: ${violation.reason}. Csak a workspace mappán belüli műveletek engedélyezettek.`,
        },
      })
    );
    process.exit(2);
  }

  process.stdout.write(JSON.stringify({ continue: true }));
  process.exit(0);
} catch {
  // Parse error — allow and do not block agent flow
  process.stdout.write(JSON.stringify({ continue: true }));
  process.exit(0);
}
