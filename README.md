# Slack Board

![A Slack thread asks whether a fix is ready for review; a rough note in Czech becomes Claude's English draft with a ticket move and a reaction, and the reply goes out only after Approve and send](docs/images/banner.gif)

[![CI status](https://github.com/d2a8k3u/slack-board/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/d2a8k3u/slack-board/actions/workflows/ci.yml)
[![latest release](https://img.shields.io/github/v/release/d2a8k3u/slack-board)](https://github.com/d2a8k3u/slack-board/releases/latest)
[![license](https://img.shields.io/github/license/d2a8k3u/slack-board)](LICENSE)
[![Node.js 24 or newer](https://img.shields.io/badge/node-%E2%89%A524-blue)](#requirements)

Every Slack message waiting for you, on one board in Claude Code. Write a rough note in any language, Claude turns it into a reply in your voice, and nothing reaches Slack or Jira until you approve it. It is built for people who work in Claude Code, answer Slack and Jira all day, and want drafts they approve rather than a bot that answers for them.

![The board in dark mode: cards for every conversation waiting for you with priority badges, search, filters, grouping and sorting](docs/images/board-dark.png)

## A morning with the board

You open Claude Code and run `/board`. Eight conversations are waiting. The two marked Decision are at the top: someone needs your call on a fix, someone asks whether a release goes out today.

You open the first card. The conversation is there, with the ticket it mentions: status, assignee, priority. You write a quick note in your own language, as rough as you like: got it, it's fixed, move it to review. A moment later Claude proposes a reply in the conversation's language and in your style, a status change for the ticket and a reaction. You fix one word in the reply and press Approve and send. The card leaves the board.

Prefer your own words? Turn off polishing in the settings and your reply goes out exactly as you wrote it.

The small talk at the bottom can wait until lunch.

![A card opened in dark mode: Claude's answer in Actions with the steps it proposes waiting for approval under it, and the start of the conversation below](docs/images/card-detail-dark.png)

## What it does

- Collects DMs, group DMs, @mentions, `@here`, `@channel`, `@everyone` and replies in your threads every 5 minutes while Claude Code is open. One conversation is one card; answer it in Slack and the card goes away.
- Keeps everything else posted in your channels in Other messages at the end of the board, grouped by channel, until you mark it read.
- Ranks cards by what they need from you: Decision, Action, Info or Small talk.
- Shows status, assignee and priority of every Jira ticket a message mentions. Claude summarises a ticket only when you ask.
- Shows the whole conversation from Slack, your own messages included, and marks where the messages waiting for you start.
- Drafts replies, reactions and Jira steps (comment, status, assignee, fields) from your note. You edit and approve; nothing is sent before that. Send as written and the reaction buttons go out at once, without Claude.
- Runs prompts about a conversation in Actions the way Claude Code does: Claude looks things up with your connectors, answers on the card, and proposes any change as steps you approve.
- Replies in the thread of any message you click and starts new messages to people or channels.
- Typo-tolerant search across people, channels, messages and tickets, filters, grouping into sections, tiles or list, light and dark theme.
- Mentions people and links channels when you type `@` or `#` in a reply. Mentions in messages show as names; click one to start a message to that person.

Drafts, rankings, ticket summaries and prompts run on the Claude account Claude Code is signed in with, so the messages and tickets they use reach Claude. The board, its database and your settings stay on your machine; [How it works](docs/how-it-works.md) lists what is stored.

## Compared with Slack AI, the Slack connector and Nolario

| | slack-board | Slack AI | Slack connector on its own | Nolario |
|---|---|---|---|---|
| What lands in front of you | DMs, mentions and replies in your threads, every 5 minutes while Claude Code is open, ranked Decision, Action, Info or Small talk | channel and thread summaries and daily recaps; a Today view with AI priorities was announced as a beta in May 2026 | what you ask Claude to search or read; no triage | Gmail, Slack, Teams and Outlook in one feed, ranked by importance |
| Replies in your voice | Claude drafts from your rough note, in your style or tone-of-voice file | Slackbot drafts and refines tone, per Slack's blog | Claude drafts when you ask; your own style is not mentioned in the docs | drafts "match your writing style", per Nolario |
| Before anything is sent | nothing reaches Slack or Jira until you click the exact text, reaction or steps | Slack advises reviewing drafts; no approval step is described | not described in the Slack or Claude docs | "Nothing is sent until you approve it", per Nolario |
| Jira next to the message | status, assignee and priority, plus Jira steps you approve | not described | only if you also connect Atlassian and ask | not listed; it names Asana, ClickUp, Notion and Microsoft To Do |
| Who reads message content | the Claude account Claude Code is signed in with; board and database on your machine | models in Slack's own cloud, per Slack | Slack's MCP server and the Claude account you connect | Nolario's servers in the USA and its model providers: Anthropic, OpenAI, Google, Mistral and Groq |
| Languages | a note in any language, the reply in the conversation's language | AI results in your chosen language; translation on Business+ | not described | not described |
| Cost | free and MIT; needs Claude Code on Pro or higher and Slack connected | AI features on paid Slack plans, which ones depends on the plan | the claude.ai connector is listed for Team and Enterprise; the official Slack plugin installs in Claude Code | from €29 a month |

Checked on 2026-11-30 against [Slack AI](https://slack.com/features/ai), Slack's [guide to AI features](https://slack.com/help/articles/25076892548883-Guide-to-AI-features-in-Slack), its [blog on AI drafting](https://slack.com/blog/productivity/ai-message-writer) and [Today announcement](https://api.slack.com/blog/news/today-daily-briefing), Slack's [MCP server docs](https://docs.slack.dev/ai/slack-mcp-server), the [claude.ai Slack connector docs](https://claude.com/docs/connectors/slack), and [Nolario](https://nolario.com) with its [privacy policy](https://nolario.com/privacy).

## Requirements

- Claude Code signed in with a claude.ai account, with Slack connected through the claude.ai Slack connector (Settings, Connectors) or the official Slack plugin `slack@claude-plugins-official`. Connect Atlassian on claude.ai too if you want the Jira features. Apart from the Slack plugin, the board uses only claude.ai connectors, never a local MCP server.
- Node.js 24 or newer on your `PATH`. The board needs no `npm install`.

## Install

Add the `d2a8k3u-construct` marketplace and install the plugin from it:

```bash
claude plugin marketplace add d2a8k3u/claude-marketplace
```

```bash
claude plugin install slack-board@d2a8k3u-construct
```

If you added the marketplace when it was called `construct`, Claude Code keeps that name: do not add it again, and install `slack-board@construct`.

Restart Claude Code, then run `/board` in any session. The board opens in your browser and fills after the first sync, about 5 seconds after Claude Code starts.

To use Jira, set `jira_site` (for example `yourteam.atlassian.net`) and `jira_projects` (for example `PROJ,OPS`) in the plugin settings. All settings are in [docs/settings.md](docs/settings.md).

## Learn more

- [Use the board](docs/usage.md): conversations, replies, threads, prompts, tickets, new messages.
- [Settings](docs/settings.md): every option with its default.
- [How it works](docs/how-it-works.md): what runs where, what Claude is asked, what is stored, and the security model.
- [Contributing](CONTRIBUTING.md): set up, checks and code style.
- [Security](SECURITY.md): what to report and how to report it privately.

## License

MIT, see [LICENSE](LICENSE).
