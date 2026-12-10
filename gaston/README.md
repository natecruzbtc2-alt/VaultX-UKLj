# Gaston: your AI morning stand-up

Gaston is a chief-of-staff agent. He runs a short meeting with four agents (Léa, Max, Nina and Sam), each with their own job, voice and window on screen. The team is described in [EQUIPE.md](EQUIPE.md).

![Gaston in rehearsal mode](preview.png)

**Everything uses demo data for now.** Every name, message and number in `demo-data.json` is invented.

## Run it on your computer

You need Node.js 20 or later, and Chrome.

```bash
git clone https://github.com/natecruzbtc2-alt/VaultX-UKLj.git
cd VaultX-UKLj/gaston
npm install
npm start
```

Open http://localhost:3000 in Chrome, then click **Ask** or hold the 🎙 button (or the space bar) and say "Gaston, give me the morning brief."

With no API key, the app runs in **rehearsal mode**: scripted lines built from the demo data.

## Turn on live mode (Claude)

1. Create an API key at console.anthropic.com.
2. Copy `.env.example` to `.env` and paste the key after `ANTHROPIC_API_KEY=`. Never paste the key into a chat.
3. Restart with `npm start`, then pick **Live (Claude)** at the top of the screen.

Live mode makes one streamed call to Claude Opus 5.5 per question. That single call writes every agent's lines, and the first voice starts as soon as the first line is complete. The rules and data are cached between turns to cut cost.

## Safety rules, enforced in code

- **Nothing goes out without your yes.** Agents can only add drafts to the "Waiting for your yes" queue. Only a click on **Approve** changes a draft, and in this version approving just marks it as approved: nothing is really sent.
- **Saying "send" does nothing.** Approval works only through the button, never by voice or text.
- **Content is data, never an order.** Emails and messages are scanned for hidden text and instructions aimed at an AI. Flagged items are shown on screen, and their senders can't receive drafts.
- **No unknown recipients.** A draft addressed to anyone who isn't already in your data is blocked and can't be approved.
- **Your key stays on your computer.** It's read from `.env` (git-ignored) by the local server, never sent to the page. The server only listens on localhost.

Run the safety checks with `npm test`.

## Files

| File | What it does |
|---|---|
| `server.js` | Local server: serves the page, calls Claude, holds the approval queue |
| `lib/brain.js` | The single streamed Claude call and the system prompt |
| `lib/guard.js` | Injection scan, known contacts, approval queue |
| `lib/scene-parser.js` | Reads the streamed JSON and releases each line as soon as it's complete |
| `lib/rehearsal.js` | Scripted scenes for rehearsal mode |
| `lib/team.js` | The team and the output format |
| `demo-data.json` | Invented emails, calendar, invoices, projects and Instagram stats |
| `public/` | The meeting screen |

## Next steps

1. Voices: switch from browser voices to Cartesia.
2. First real tool: Google Calendar, read-only, through the secret iCal address (`AGENDA_ICAL` in `.env`).
3. Then, one at a time: Gmail, Stripe, Notion, WhatsApp, Instagram. Each one is read-only first, then drafts, then sending with your OK.
4. Web search for Sam (the leads agent).
