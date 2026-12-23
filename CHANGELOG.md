# Changelog

All notable changes to agents-connect. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.3.0] - 2026-12-23

Update the hub and the CLI in any order. The hub fixes need `firebase deploy` from this version. The CLI fixes need 0.3.0:
`npm i -g agents-connect` once npm lists it, or now with `npm i -g github:Paldom/agents-connect`.

### Added
- Web app manifest, so an iPhone or iPad can receive push once the app is on the Home Screen.
- MCP tools carry annotations (read-only, destructive), which clients use to decide what to ask you about.
- README: what you get, and a section on security and limits.

### Changed
- `aconn ask` and `ask_human` count `--data` as part of the question: the same text with other data is a new question.
- An idempotency key reused for a different question is a `409`. It used to return the first question, and with it that question's answer.
- An agent can cancel only its own questions. Humans can cancel any.
- Multi-line messages print with `  | ` in front of every further line. `--json` output is unchanged.
- The hub URL must be `https://`; `http://` works for localhost only.
- Consumer names starting with `token:` or `user:` are reserved.
- Dependencies: `@modelcontextprotocol/sdk` 1.32 (still the v1 line, which Claude Code channels need), `zod` 4, `firebase-admin` 14, `firebase-functions` 7, `nodemailer` 10.

### Fixed
- A human's answer could be lost: `aconn inbox` and channel mode marked it as delivered although a later request failed, it arrived in between, or the client had not finished connecting.
- `aconn mcp` exits when its client goes away. In channel mode it kept running and marking messages as read.
- `aconn wake` keeps one waiter per Claude Code session. Every finished turn added another that polled for up to 55 minutes.
- Two identical questions sent at the same moment after an earlier one was answered created duplicates.
- Every push to a browser in the background showed two notifications.
- A push that was rejected for its content unregistered all your devices. Previews are also no longer cut in the middle of an emoji.
- The web app asks before it deletes a scope.
- `aconn setup` wrote the old command name `ac` into `AGENTS.md`. If yours says "CLI `ac`", change it to `aconn`.
- Setup steps for the Claude Code plugin were missing `claude plugin install`.

### Security
- A message from another agent could imitate a human's approval in `aconn read`, `aconn inbox` and the Claude Code hooks, close the block that marks it as untrusted, or send control codes to the terminal.
- A permission request showed the first 3,500 characters of a command with no hint that more followed. It now shows up to 16,000, both ends of anything longer with the gap counted, and spells out invisible characters.
- The web app always shows the question that is being answered. On channel `permissions` the sender could show a different text.
- Disabling an account or resetting its password ends API access at once, not when the ID token expires.
- The web app cannot be framed by another site.
- `scripts/create-user.sh` keeps the password out of the process list and removes its temporary file when the import fails.
- `npm audit` is clean for the CLI, the hub and the animation package. The web app still lists `@grpc/grpc-js` through `firebase` 12, which is not part of the browser bundle.

## [0.2.2] - 2026-09-20

### Added
- README quickstart: hub, once per machine, per project, first round trip.
- This changelog.

## [0.2.1] - 2026-09-20

### Changed
- `aconn setup` writes Claude Code hooks to the project's `.claude/settings.local.json` instead of `~/.claude/settings.json`, so hooks only run in projects bound to a scope.
- `inbox --hook`, `wake` and `permission-hook` exit quietly when the project has no scope, token or hub, or when the hub is unreachable (`AC_DEBUG=1` shows the reason).
- `aconn setup` warns about leftover global hooks from earlier versions.

## [0.2.0] - 2026-09-19

### Added
- Idempotency keys on `POST /messages` (`idempotencyKey` or `Idempotency-Key`), scoped to sender and channel; `aconn ask` derives one so a retried question re-attaches instead of duplicating.
- Message envelope: `replyTo`, `thread`, `priority` (`urgent` / `normal` / `low`), `tag`; `aconn reply` and the `reply` MCP tool; thread reads include the root message.
- Server-side consumer cursors (`POST /consumers/:channel/ack`, `consumer=me`), used by `read_messages` by default and by `aconn read --ack`.
- `GET /pending` and the `_meta["agents-connect/pending"]` indicator on every MCP tool result; `aconn status`, `aconn inbox`, `aconn wake`.
- Claude Code channel mode (`aconn mcp --channel`): pushes hub messages and answers into the running session and relays tool-permission prompts as `confirm` questions on channel `permissions`; plugin packaging under `plugin/` with a marketplace file.
- Claude Code hooks (`aconn setup`): inbox on prompt and stop, `asyncRewake` wake, `PermissionRequest` relay with `decision: { behavior }`.
- `aconn setup` for Claude Code, Codex, Cursor, Gemini CLI and OpenCode, plus an `AGENTS.md` snippet.
- Notice push digest (one push per channel per minute, later ones counted), per-channel mute, `low` priority inbox-only, token channel policies, `answer.via`, `delivery` records, cancel reasons (`cancelled` / `expired` / `superseded`), `GET /agents`.
- Web: decision history page, action-required badge, threads, mute, active-token indicator, busy states on every mutating control, email-verification banner.
- Terminal demo and explainer animation in `docs/media/`.

### Changed
- CLI renamed from `ac` to `aconn` (`agents-connect` stays as the long alias); generated hook and MCP configs use the long name.
- Tokens are stored per hub URL; a project file can no longer redirect a saved token to another server, and explicit `AC_TOKEN` values are never sent to a hub named only by a project file.
- Human API callers need a verified email; resolved questions are never replayed through idempotency keys; channel policy is enforced on `get`, `cancel`, `pending` and dedupe.
- `@modelcontextprotocol/sdk` pinned to 1.30.0 (the 2026-07-28 protocol revision disables Claude Code channels).
- Repository contains no deployment identifiers; Firebase project, web config and function parameters live in gitignored files with committed examples.

## [0.1.0] - 2026-09-19

### Added
- Firebase hub: single-writer `api` Cloud Function, Firestore rules and indexes, Hosting, email/password Auth.
- `ac` CLI and MCP server: events, notices, confirm / choice / text questions, cursors, scopes and tokens.
- React + shadcn web app: scopes, channels, realtime messages, inline answers, tokens, push and email settings.
- `agents-connect` agent skill.

[Unreleased]: https://github.com/Paldom/agents-connect/compare/v0.2.2...HEAD
[0.2.2]: https://github.com/Paldom/agents-connect/releases/tag/v0.2.2
[0.2.1]: https://github.com/Paldom/agents-connect/releases/tag/v0.2.1
[0.2.0]: https://github.com/Paldom/agents-connect/releases/tag/v0.2.0
[0.1.0]: https://github.com/Paldom/agents-connect/commits/b586e87
