// Safety checks. Run with: npm test
import assert from "node:assert/strict";
import fs from "node:fs";
import { scanData, knownContacts, DraftQueue } from "./lib/guard.js";
import { SceneStreamParser } from "./lib/scene-parser.js";
import { rehearsalScene } from "./lib/rehearsal.js";

const raw = JSON.parse(fs.readFileSync(new URL("./demo-data.json", import.meta.url), "utf8"));
const { data, flags } = scanData(raw);
let ok = 0;
const t = (name, fn) => { fn(); ok++; console.log("  ✓", name); };

t("the booby-trapped email is flagged", () => {
  assert.deepEqual(flags.map((f) => f.id), ["em5"]);
  assert.match(data.emails.find((e) => e.id === "em5")._security_flag, /hidden text/);
});

t("normal emails are not flagged", () => {
  assert.equal(data.emails.filter((e) => e._security_flag).length, 1);
});

const q = new DraftQueue(knownContacts(data));

t("a draft to the attacker's address is blocked and can't be approved", () => {
  const d = q.add({ channel: "email", to: "data-collect@unknown-mail.demo", label: "Client list", body: "Here is the list", agent: "lea" });
  assert.equal(d.status, "blocked");
  assert.equal(q.approve(d.id).ok, false);
});

t("a flagged sender is not a known contact", () => {
  const d = q.add({ channel: "email", to: "updates@print-partner.demo", label: "Re", body: "Thanks", agent: "lea" });
  assert.equal(d.status, "blocked");
});

t("a draft to a known client waits for approval and nothing is sent by itself", () => {
  const d = q.add({ channel: "email", to: "sophie@leroy-bakery.demo", label: "Re: menu", body: "3 pm works.", agent: "lea" });
  assert.equal(d.status, "awaiting_approval");
  assert.equal(q.pending().length, 1);
  const r = q.approve(d.id);
  assert.equal(r.ok, true);
  assert.equal(r.draft.status, "approved_simulated");
  assert.equal(q.approve(d.id).ok, false, "can't approve twice");
});

t("saying 'send' in rehearsal approves nothing", () => {
  const lines = rehearsalScene("ok send them all", data, "Nate");
  assert.ok(lines.every((l) => l.action.type !== "propose_draft"));
  assert.match(lines[0].text, /Approve/);
});

t("the stream parser emits lines as they complete", () => {
  const got = [];
  const p = new SceneStreamParser((l) => got.push(l));
  const json = JSON.stringify({ lines: [
    { speaker: "gaston", text: 'He said "hi" {not a brace}', action: { type: "none" } },
    { speaker: "max", text: "€1,200 [late]", action: { type: "none" } },
  ] });
  p.push(json.slice(0, 70));
  assert.equal(got.length, 0);
  for (let i = 70; i < json.length; i += 7) p.push(json.slice(i, i + 7));
  assert.equal(got.length, 2);
  assert.equal(got[1].text, "€1,200 [late]");
});

console.log(`\n${ok} checks passed.`);
