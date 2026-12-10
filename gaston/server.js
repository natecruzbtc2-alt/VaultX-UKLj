// Gaston: local server. Serves the meeting screen and keeps your API key off the page.
import "dotenv/config";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Anthropic from "@anthropic-ai/sdk";
import { TEAM, SPEAKERS, ACTION_TYPES, emptyAction } from "./lib/team.js";
import { scanData, knownContacts, DraftQueue } from "./lib/guard.js";
import { Brain, buildSystem, buildDataBlock } from "./lib/brain.js";
import { rehearsalScene } from "./lib/rehearsal.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const HOST = "127.0.0.1"; // only reachable from this computer

const rawData = JSON.parse(fs.readFileSync(path.join(here, "demo-data.json"), "utf8"));
const { data, flags } = scanData(rawData);
const owner = data.owner?.name || "boss";
const teamPlan = fs.readFileSync(path.join(here, "EQUIPE.md"), "utf8");

const hasKey = Boolean(process.env.ANTHROPIC_API_KEY?.trim());
const forcedRehearsal = process.env.GASTON_MODE === "rehearsal";
const liveAvailable = hasKey && !forcedRehearsal;

let brain = liveAvailable ? new Brain({ system: buildSystem(teamPlan, owner), dataBlock: buildDataBlock(data) }) : null;
let queue = new DraftQueue(knownContacts(data));

const MIME = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".json": "application/json" };

function sendJson(res, status, body) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  let s = "";
  for await (const c of req) {
    s += c;
    if (s.length > 100_000) throw new Error("Body too large");
  }
  return s ? JSON.parse(s) : {};
}

// Only this page may call the API: a custom header forces a CORS preflight,
// which other websites can't pass.
function isTrusted(req) {
  return req.headers["x-gaston"] === "1";
}

function cleanLine(line) {
  if (!line || !SPEAKERS.includes(line.speaker) || typeof line.text !== "string") return null;
  const a = { ...emptyAction(), ...(line.action || {}) };
  if (!ACTION_TYPES.includes(a.type)) a.type = "none";
  return { speaker: line.speaker, text: line.text.slice(0, 600), action: a };
}

async function handleTurn(req, res) {
  const { text = "", mode } = await readBody(req);
  const userText = String(text).slice(0, 2000).trim() || "Gaston, give me the morning brief.";
  const useLive = mode !== "rehearsal" && liveAvailable;

  res.writeHead(200, { "content-type": "application/x-ndjson", "cache-control": "no-store" });
  const emit = (obj) => res.write(JSON.stringify(obj) + "\n");

  const onLine = (raw) => {
    const line = cleanLine(raw);
    if (!line) return;
    if (line.action.type === "propose_draft") {
      const draft = queue.add({ ...line.action, agent: line.speaker });
      line.draftId = draft.id;
      emit({ type: "draft", draft });
    }
    emit({ type: "line", line });
  };

  const started = Date.now();
  try {
    if (useLive) {
      const usage = await brain.turn(userText, onLine);
      emit({ type: "done", mode: "live", ms: Date.now() - started, usage });
    } else {
      for (const line of rehearsalScene(userText, data, owner)) {
        onLine(line);
        await new Promise((r) => setTimeout(r, 60));
      }
      emit({ type: "done", mode: "rehearsal", ms: Date.now() - started });
    }
  } catch (err) {
    let message = "Something went wrong.";
    if (err instanceof Anthropic.AuthenticationError) message = "Your Claude API key was refused. Check ANTHROPIC_API_KEY in .env.";
    else if (err instanceof Anthropic.RateLimitError) message = "Claude is rate limited right now. Try again in a minute.";
    else if (err instanceof Anthropic.APIError) message = `Claude API error ${err.status}: ${err.message}`;
    else if (err instanceof Error) message = err.message;
    console.error("[turn]", message);
    emit({ type: "error", message });
  }
  res.end();
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (url.pathname.startsWith("/api/")) {
      if (req.method !== "GET" && !isTrusted(req)) return sendJson(res, 403, { error: "Forbidden" });

      if (req.method === "GET" && url.pathname === "/api/state") {
        return sendJson(res, 200, {
          owner,
          team: TEAM,
          liveAvailable,
          defaultMode: liveAvailable ? "live" : "rehearsal",
          flags,
          drafts: queue.drafts,
          data,
        });
      }
      if (req.method === "POST" && url.pathname === "/api/turn") return await handleTurn(req, res);

      const m = url.pathname.match(/^\/api\/drafts\/(d\d+)\/(approve|reject)$/);
      if (req.method === "POST" && m) {
        const body = await readBody(req);
        // Approval needs an explicit confirmation from the button click.
        if (m[2] === "approve" && body.confirm !== "yes") return sendJson(res, 400, { error: "Missing confirmation." });
        const result = m[2] === "approve" ? queue.approve(m[1]) : queue.reject(m[1]);
        if (result.ok) console.log(`[draft] ${m[1]} ${result.draft.status}`);
        return sendJson(res, result.ok ? 200 : 409, result);
      }
      if (req.method === "POST" && url.pathname === "/api/reset") {
        brain?.reset();
        queue = new DraftQueue(knownContacts(data));
        return sendJson(res, 200, { ok: true });
      }
      return sendJson(res, 404, { error: "Not found" });
    }

    // Static files from public/
    const rel = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    const file = path.normalize(path.join(here, "public", rel));
    if (!file.startsWith(path.join(here, "public"))) return sendJson(res, 403, { error: "Forbidden" });
    fs.readFile(file, (err, buf) => {
      if (err) return sendJson(res, 404, { error: "Not found" });
      res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
      res.end(buf);
    });
  } catch (err) {
    console.error(err);
    if (!res.headersSent) sendJson(res, 500, { error: "Server error" });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`\n  Gaston is ready: http://localhost:${PORT}  (open it in Chrome)`);
  console.log(`  Mode: ${liveAvailable ? "live (Claude API key found)" : "rehearsal (no API key needed)"}`);
  console.log(`  API key: ${hasKey ? "found in .env (not shown)" : "not set"}`);
  if (flags.length) console.log(`  Security: ${flags.length} suspicious item(s) flagged in the data`);
  console.log("");
});
