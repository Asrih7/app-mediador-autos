#!/usr/bin/env node
/**
 * Zero-dependency helper for the mr-review skill: post MR notes and create MRs on GitLab via `glab`.
 *
 *   node .claude/skills/mr-review/scripts/gitlab-mr.mjs note   [--mr <iid>] [--file <path>] [--dry-run]
 *   node .claude/skills/mr-review/scripts/gitlab-mr.mjs create --title "<título>" [--target environment/test]
 *                                                              [--draft] [--file <path>] [--dry-run]
 *
 * The body (note or MR description) is read from --file or stdin as UTF-8.
 * `glab` is always invoked through execFileSync with an argument array (no shell), so multi-line
 * Markdown, accents, quotes and backticks reach GitLab unchanged, including on Windows.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

const DEFAULT_TARGET = 'environment/test';
const DEFAULT_HOST = 'gitlab.caser.local';
// Windows limits the whole command line to 32,767 chars; keep the body well below that.
const MAX_BODY_CHARS = 30000;
const CONVENTIONAL_TITLE =
	/^(feat|fix|refactor|test|docs|style|chore|perf|build|ci|revert)(\([a-z0-9-]+\))?!?: [^A-Z\s].*[^.]$/;

const USAGE = `Usage:
  node .claude/skills/mr-review/scripts/gitlab-mr.mjs note [--mr <iid>] [--file <path>] [--dry-run]
  node .claude/skills/mr-review/scripts/gitlab-mr.mjs create --title "<título>" [--target ${DEFAULT_TARGET}] [--draft] [--file <path>] [--dry-run]

The body is read from --file, or from stdin when --file is omitted.`;

function fail(message, code = 1) {
	console.error(`✖ ${message}`);
	process.exit(code);
}

function warn(message) {
	console.error(`⚠ ${message}`);
}

/** Runs a command without a shell. Returns { ok, stdout, stderr, code }. */
function run(cmd, args) {
	try {
		const stdout = execFileSync(cmd, args, {
			encoding: 'utf8',
			stdio: ['ignore', 'pipe', 'pipe'],
			windowsHide: true,
			maxBuffer: 16 * 1024 * 1024
		});
		return { ok: true, stdout: stdout.trim(), stderr: '', code: 0 };
	} catch (err) {
		if (err.code === 'ENOENT') {
			return { ok: false, stdout: '', stderr: `${cmd}: command not found`, code: 'ENOENT' };
		}
		return {
			ok: false,
			stdout: String(err.stdout ?? '').trim(),
			stderr: String(err.stderr ?? err.message ?? '').trim(),
			code: err.status ?? 1
		};
	}
}

function readBody(file) {
	let raw;
	if (file) {
		try {
			raw = readFileSync(file, 'utf8');
		} catch (err) {
			fail(`Cannot read --file "${file}": ${err.message}`);
		}
	} else {
		if (process.stdin.isTTY) fail(`No body provided. Pipe Markdown on stdin or use --file <path>.\n\n${USAGE}`, 2);
		try {
			raw = readFileSync(0, 'utf8');
		} catch (err) {
			fail(`Cannot read stdin: ${err.message}`);
		}
	}
	const body = raw
		.replace(/^\uFEFF/, '')
		.replace(/\r\n/g, '\n')
		.trim();
	if (!body) fail('The body is empty.');
	if (body.length > MAX_BODY_CHARS) {
		fail(`The body has ${body.length} characters (max ${MAX_BODY_CHARS} for a safe command line). Split it.`);
	}
	return body;
}

function gitHost() {
	const res = run('git', ['remote', 'get-url', 'origin']);
	if (!res.ok) return DEFAULT_HOST;
	// https://host/group/repo.git | ssh://git@host:2222/... | git@host:group/repo.git
	const match = res.stdout.match(/^(?:[a-z+]+:\/\/)?(?:[^@/]+@)?([^/:]+)/i);
	return match ? match[1] : DEFAULT_HOST;
}

function currentBranch() {
	const res = run('git', ['rev-parse', '--abbrev-ref', 'HEAD']);
	if (!res.ok) fail(`Not inside a git repository: ${res.stderr}`);
	if (res.stdout === 'HEAD') fail('Detached HEAD: check out the source branch first, or pass --mr <iid>.');
	return res.stdout;
}

function ensureGlab() {
	const version = run('glab', ['--version']);
	if (version.code === 'ENOENT') {
		fail(
			'glab is not installed or not on PATH.\n' +
				'  Install: winget install GLab.GLab   (or: scoop install glab)\n' +
				`  Then:    glab auth login --hostname ${DEFAULT_HOST}`
		);
	}
	const host = gitHost();
	const auth = run('glab', ['auth', 'status', '--hostname', host]);
	if (!auth.ok) {
		fail(`glab is not authenticated for ${host}.\n  Run: glab auth login --hostname ${host}\n${auth.stderr}`);
	}
}

function glabOrFail(args, what) {
	const res = run('glab', args);
	if (!res.ok) fail(`${what} failed (exit ${res.code}).\n${res.stderr || res.stdout}`);
	return res.stdout;
}

function printDryRun(args, body) {
	const shown = args.map((a) => (a === body ? `<body: ${body.length} chars>` : JSON.stringify(a)));
	console.log(`[dry-run] glab ${shown.join(' ')}`);
	console.log('[dry-run] body:\n' + body);
}

/**
 * glab >= 1.6x turned `mr note` into a command group (`mr note create|list|resolve|...`).
 * Use `mr note create` when available (with --unique so a retry never double-posts);
 * fall back to the legacy `mr note <id> --message` form on older glab versions.
 */
function noteArgs(mr, body) {
	const target = mr ? [mr] : [];
	const help = run('glab', ['mr', 'note', '--help']);
	const legacy = help.code !== 'ENOENT' && !/^\s*create\s/m.test(`${help.stdout}\n${help.stderr}`);
	if (legacy) return ['mr', 'note', ...target, '--message', body];
	return ['mr', 'note', 'create', ...target, '--message', body, '--unique'];
}

/** Returns the open MR for an IID or branch ({ iid, web_url, ... }), or null if there is none. */
function findOpenMr(ref) {
	const res = run('glab', ['mr', 'view', ...(ref ? [ref] : []), '--output', 'json']);
	if (!res.ok) return null;
	try {
		const mr = JSON.parse(res.stdout);
		if (mr.error || (mr.state && mr.state !== 'opened')) return null;
		return mr;
	} catch {
		return { iid: ref ?? '?', web_url: '' }; // older glab without JSON output: view succeeded, so it exists
	}
}

function cmdNote(values) {
	const body = readBody(values.file);
	const mr = values.mr;
	if (mr && !/^\d+$/.test(mr)) fail(`--mr must be a numeric MR IID, got "${mr}".`, 2);

	if (values['dry-run']) return printDryRun(noteArgs(mr, body), body);

	ensureGlab();
	const ref = mr ? `!${mr}` : `branch "${currentBranch()}"`;
	const open = findOpenMr(mr);
	if (!open) fail(`No open merge request found for ${ref}.\n  Create one first with the "create" subcommand.`);
	const out = glabOrFail(noteArgs(mr, body), `Posting note to ${ref}`);
	console.log(`✔ Note posted to !${open.iid} ${open.web_url ?? ''}`.trim() + (out ? `\n${out}` : ''));
}

function cmdCreate(values) {
	const title = (values.title ?? '').trim();
	if (!title) fail(`--title is required.\n\n${USAGE}`, 2);
	if (title.length > 100) warn(`Title is ${title.length} chars; keep it at 100 or fewer.`);
	if (!CONVENTIONAL_TITLE.test(title)) {
		warn('Title does not look like a Conventional Commit ("feat(scope): subject en minúscula sin punto final").');
	}
	const target = values.target || DEFAULT_TARGET;
	if (target === 'master') warn('Target is "master"; feature branches in this repo merge into environment/test.');
	const description = readBody(values.file);
	const branch = currentBranch();
	if (branch === target) fail(`Current branch is the target branch "${target}".`);

	const args = [
		'mr',
		'create',
		'--title',
		title,
		'--description',
		description,
		'--source-branch',
		branch,
		'--target-branch',
		target,
		'--remove-source-branch',
		...(values.draft ? ['--draft'] : []),
		'--yes'
	];

	if (values['dry-run']) return printDryRun(args, description);

	ensureGlab();
	const existing = findOpenMr(branch);
	if (existing) {
		fail(`An open merge request already exists for "${branch}": !${existing.iid} ${existing.web_url ?? ''}
  Use the "note" subcommand instead.`);
	}
	const remote = run('git', ['ls-remote', '--heads', 'origin', branch]);
	if (!remote.ok) fail(`Cannot reach origin to verify the branch: ${remote.stderr}`);
	const remoteSha = remote.stdout.split(/\s+/)[0];
	if (!remoteSha) fail(`Branch "${branch}" does not exist on origin. Push it first: git push -u origin ${branch}`);
	const localSha = run('git', ['rev-parse', 'HEAD']).stdout;
	if (remoteSha !== localSha) {
		warn(`origin/${branch} (${remoteSha.slice(0, 8)}) differs from local HEAD (${localSha.slice(0, 8)}).`);
		warn('The MR uses the remote state. Push first if local commits should be included.');
	}

	const out = glabOrFail(args, 'Creating the merge request');
	console.log(`✔ Merge request created: ${branch} → ${target}${out ? `\n${out}` : ''}`);
}

function main() {
	let parsed;
	try {
		parsed = parseArgs({
			allowPositionals: true,
			options: {
				mr: { type: 'string' },
				file: { type: 'string' },
				title: { type: 'string' },
				target: { type: 'string' },
				draft: { type: 'boolean', default: false },
				'dry-run': { type: 'boolean', default: false },
				help: { type: 'boolean', short: 'h', default: false }
			}
		});
	} catch (err) {
		fail(`${err.message}\n\n${USAGE}`, 2);
	}
	const { values, positionals } = parsed;
	const [command] = positionals;
	if (values.help || !command) {
		console.log(USAGE);
		process.exit(values.help ? 0 : 2);
	}
	if (command === 'note') return cmdNote(values);
	if (command === 'create') return cmdCreate(values);
	fail(`Unknown subcommand "${command}".\n\n${USAGE}`, 2);
}

main();
