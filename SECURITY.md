# Security policy

## Supported versions

Security fixes go into the latest release only. Before you report, update the plugin (`claude plugin update slack-board@d2a8k3u-construct`) and check that the problem is still there.

## Report a vulnerability

Report it privately through the [vulnerability reporting form](https://github.com/d2a8k3u/slack-board/security/advisories/new) on GitHub. Only you and the maintainers see the report. Do not open a public issue, pull request or discussion about it.

Report anything that breaks what the board promises:

- Something reaches Slack, Jira or another connector without your click on the exact text, reaction or steps shown.
- A Slack message, ticket or tool result makes Claude follow instructions written inside it.
- A prompt from Actions runs a connector tool that is not read-only, or a tool outside your claude.ai connectors and the official Slack plugin.
- Another web page, another host name or a request without the board's secret reaches the board's API.
- The board stores email addresses or profile details.

The messages and tickets a draft, ranking or summary is based on reach Claude as part of that request, which is expected. See [How it works](docs/how-it-works.md).

Include the plugin version, the Claude Code version, the Node.js version, the OS and the smallest steps that show the problem. Use made-up messages, tickets and tokens, never real ones.
