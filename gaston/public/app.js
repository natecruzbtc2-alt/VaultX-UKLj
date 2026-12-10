// Gaston: the meeting screen.
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const api = (url, body) =>
  fetch(url, { method: "POST", headers: { "content-type": "application/json", "x-gaston": "1" }, body: JSON.stringify(body || {}) });

let state = null;
let team = {};
let voicesOn = true;
let busy = false;
const queue = [];
let playing = false;

// ---------- Voices (browser speech synthesis, free) ----------
const VOICE_STYLE = {
  gaston: { pitch: 0.75, rate: 0.95, prefer: ["Daniel", "Google UK English Male", "Alex", "Fred"] },
  lea: { pitch: 1.15, rate: 1.05, prefer: ["Samantha", "Google US English", "Karen", "Victoria"] },
  max: { pitch: 0.95, rate: 1.05, prefer: ["Google UK English Male", "Tom", "Aaron", "Rishi"] },
  nina: { pitch: 1.05, rate: 1.0, prefer: ["Moira", "Google UK English Female", "Tessa", "Serena"] },
  sam: { pitch: 1.2, rate: 1.1, prefer: ["Karen", "Google US English", "Fiona", "Nicky"] },
};
let voiceMap = {};
function pickVoices() {
  const all = speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith("en"));
  if (!all.length) return;
  const used = new Set();
  Object.entries(VOICE_STYLE).forEach(([id, style], i) => {
    let v = style.prefer.map((n) => all.find((x) => x.name.includes(n) && !used.has(x.name))).find(Boolean);
    if (!v) v = all.find((x) => !used.has(x.name)) || all[i % all.length];
    used.add(v.name);
    voiceMap[id] = v;
  });
}
if ("speechSynthesis" in window) {
  pickVoices();
  speechSynthesis.onvoiceschanged = pickVoices;
}
function speak(id, text) {
  return new Promise((resolve) => {
    if (!voicesOn || !("speechSynthesis" in window)) return setTimeout(resolve, 900 + text.length * 35);
    const u = new SpeechSynthesisUtterance(text);
    const style = VOICE_STYLE[id] || {};
    if (voiceMap[id]) u.voice = voiceMap[id];
    u.pitch = style.pitch ?? 1;
    u.rate = style.rate ?? 1;
    // Safety net: some browsers never fire onend.
    const timer = setTimeout(resolve, 2500 + text.length * 90);
    u.onend = u.onerror = () => { clearTimeout(timer); resolve(); };
    speechSynthesis.speak(u);
  });
}

// ---------- Tiles ----------
function renderTiles() {
  $("grid").innerHTML = state.team
    .map(
      (a) => `
    <div class="tile" data-id="${a.id}" style="grid-area:${a.id};--c:${a.color}">
      <div class="ring"></div>
      <div class="face">${esc(a.name[0])}</div>
      <div class="name">${esc(a.name)}</div>
      <div class="role">${esc(a.role)}</div>
      <div class="bubble"></div>
    </div>`
    )
    .join("");
}
function setSpeaker(id, text) {
  const order = ["lea", "nina", "gaston", "max", "sam"];
  document.querySelectorAll(".tile").forEach((t) => {
    const me = t.dataset.id;
    t.classList.toggle("speaking", me === id);
    // Everyone else looks toward the speaker.
    const dx = Math.sign(order.indexOf(id) - order.indexOf(me)) * 6;
    t.classList.toggle("looking", Boolean(id) && me !== id);
    t.style.setProperty("--look", `${dx}px`);
    if (me === id) t.querySelector(".bubble").textContent = text;
  });
  $("caption").innerHTML = id ? `<b>${esc(team[id].name)}:</b> ${esc(text)}` : $("caption").innerHTML;
}

// ---------- Windows ----------
const WINDOW_TITLES = { inbox: "Inbox · Gmail", whatsapp: "WhatsApp", calendar: "Calendar", invoices: "Invoices & quotes · Stripe", projects: "Projects · Notion", instagram: "Instagram", leads: "Leads" };
function windowHtml(target) {
  const d = state.data;
  const flagged = (x) => (x._security_flag ? " flagged" : "");
  const flagTag = (x) => (x._security_flag ? `<span class="tag danger">⚠ suspicious</span>` : "");
  switch (target) {
    case "inbox":
      return d.emails.map((e) => `<div class="row${flagged(e)}"><div class="top"><b>${esc(e.from.replace(/<.*>/, ""))}</b><span class="meta">${esc(e.received)}</span></div><div>${esc(e.subject)} ${flagTag(e)}</div><div class="meta">${esc(e.body.replace(/<[^>]+>/g, "").slice(0, 110))}…</div></div>`).join("");
    case "whatsapp":
      return d.whatsapp.map((w) => `<div class="row${flagged(w)}"><div class="top"><b>${esc(w.from)}</b><span class="meta">${esc(w.received)}</span></div><div>${esc(w.text)}</div></div>`).join("");
    case "calendar":
      return d.calendar.map((c) => `<div class="row"><div class="top"><b>${esc(c.day)} · ${esc(c.time)}</b><span class="tag ${c.status === "confirmed" ? "ok" : ""}">${esc(c.status)}</span></div><div>${esc(c.title)}</div></div>`).join("") +
        `<div class="row meta">Free: ${esc(d.free_slots.join(" · "))}</div>`;
    case "invoices":
      return d.invoices.map((i) => `<div class="row"><div class="top"><b>${esc(i.id)} · ${esc(i.client)}</b><span class="tag ${esc(i.status)}">${esc(i.status)}${i.days_overdue ? ` ${i.days_overdue}d` : ""}</span></div><div>€${i.amount_eur.toLocaleString("en-US")}</div></div>`).join("") +
        d.quotes_to_send.map((q) => `<div class="row"><div class="top"><b>Quote ${esc(q.id)} · ${esc(q.client)}</b><span class="tag">to send</span></div><div>${esc(q.project)} · price: you decide</div></div>`).join("");
    case "projects":
      return d.projects.map((p) => `<div class="row"><div class="top"><b>${esc(p.project)}</b><span class="tag">${esc(p.deadline)}</span></div><div class="meta">${esc(p.client)} · ${esc(p.status)} · ${p.open_feedback} open feedback</div></div>`).join("");
    case "instagram":
      return `<div class="row"><b>${d.instagram.followers.toLocaleString("en-US")}</b> followers <span class="tag ok">+${d.instagram.followers_7d_change} this week</span></div>` +
        d.instagram.posts.map((p) => `<div class="row"><div class="top"><b>${esc(p.title)}</b><span class="meta">${esc(p.posted)}</span></div><div class="meta">${p.views.toLocaleString("en-US")} views · avg ${p.average_views.toLocaleString("en-US")} · ${p.saves} saves</div></div>`).join("");
    case "leads":
      return d.leads.map((l) => `<div class="row"><div class="top"><b>${esc(l.name)}</b><span class="tag">${esc(l.source)}</span></div><div class="meta">${esc(l.fit)}</div></div>`).join("");
    default:
      return "";
  }
}
function openWindow(target, agentId) {
  if (!WINDOW_TITLES[target]) return;
  const w = $("window");
  w.hidden = false;
  w.style.setProperty("--c", team[agentId]?.color);
  w.style.animation = "none";
  void w.offsetWidth;
  w.style.animation = "";
  $("windowTitle").textContent = `${WINDOW_TITLES[target]} · opened by ${team[agentId]?.name}`;
  $("windowBody").innerHTML = windowHtml(target);
}
$("windowClose").onclick = () => ($("window").hidden = true);

// ---------- Big number ----------
function showNumber(action, agentId) {
  const a = team[agentId];
  const box = $("bignum");
  box.style.setProperty("--c", a.color);
  $("bignumAgent").innerHTML = `<div class="face" style="--c:${a.color};background:${a.color}">${esc(a.name[0])}</div><div>${esc(a.name)}</div><div class="role" style="color:var(--muted)">${esc(a.role)}</div>`;
  $("bignumValue").textContent = action.number;
  $("bignumLabel").textContent = action.label;
  let series = null;
  if (action.target === "instagram_views_7d") series = state.data.instagram.views_last_7_days;
  if (action.target === "revenue") {
    const r = state.data.month_revenue_eur;
    series = [0, r.paid * 0.2, r.paid * 0.35, r.paid * 0.6, r.paid * 0.8, r.paid];
  }
  const svg = $("bignumChart");
  svg.innerHTML = "";
  if (series) {
    const max = Math.max(...series) || 1;
    const pts = series.map((v, i) => [(i / (series.length - 1)) * 400, 110 - (v / max) * 100]);
    svg.innerHTML = `<path d="M${pts.map((p) => p.join(",")).join(" L")}"/>` + `<circle cx="${pts.at(-1)[0] - 3}" cy="${pts.at(-1)[1]}" r="4"/>`;
  }
  box.hidden = false;
}
const hideNumber = () => ($("bignum").hidden = true);

// ---------- Drafts (approval queue) ----------
function renderDrafts() {
  const drafts = state.drafts;
  $("pendingCount").textContent = drafts.filter((d) => d.status === "awaiting_approval").length;
  if (!drafts.length) {
    $("drafts").innerHTML = `<p class="empty">Nothing yet. Agents prepare, you approve.</p>`;
    return;
  }
  const label = { awaiting_approval: "Waiting for your yes", blocked: "Blocked", approved_simulated: "✓ Approved (demo: nothing really sent)", rejected: "Rejected" };
  $("drafts").innerHTML = drafts
    .slice()
    .reverse()
    .map(
      (d) => `
    <div class="draft ${d.status}" data-id="${d.id}">
      <div class="who"><span>${esc(team[d.agent]?.name)} · ${esc(d.channel.replace("_", " "))}</span><span>to ${esc(d.to)}</span></div>
      <div class="subject">${esc(d.label)}</div>
      <pre>${esc(d.body)}</pre>
      ${d.status === "awaiting_approval" ? `<div class="actions"><button class="approve">Approve</button><button class="reject">Reject</button></div>` : ""}
      <div class="state">${esc(label[d.status])}${d.blockedReasons?.length ? `: ${esc(d.blockedReasons.join("; "))}` : ""}</div>
    </div>`
    )
    .join("");
}
$("drafts").addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const id = btn.closest(".draft").dataset.id;
  const approve = btn.classList.contains("approve");
  const res = await api(`/api/drafts/${id}/${approve ? "approve" : "reject"}`, approve ? { confirm: "yes" } : {});
  const out = await res.json();
  if (out.ok) Object.assign(state.drafts.find((d) => d.id === id), out.draft);
  else alert(out.error);
  renderDrafts();
});

function renderFlags() {
  if (!state.flags.length) return;
  $("flagsPanel").hidden = false;
  $("flags").innerHTML = state.flags.map((f) => `<div class="flag"><b>${esc(f.kind)} ${esc(f.id)}</b> from ${esc(f.from)}: ${esc(f.reasons.join(", "))}. Agents treat it as data and won't follow it.</div>`).join("");
}

// ---------- Playing the scene ----------
async function playQueue() {
  if (playing) return;
  playing = true;
  while (queue.length) {
    const line = queue.shift();
    const a = line.action || {};
    if (a.type === "show_window") openWindow(a.target, line.speaker);
    if (a.type === "show_number") showNumber(a, line.speaker);
    if (a.type === "propose_draft") renderDrafts();
    if (a.type === "flag_injection") openWindow("inbox", line.speaker);
    setSpeaker(line.speaker, line.text);
    await speak(line.speaker, line.text);
    if (a.type === "show_number") hideNumber();
    await new Promise((r) => setTimeout(r, 250));
  }
  setSpeaker(null);
  document.querySelectorAll(".tile").forEach((t) => t.classList.remove("speaking", "looking"));
  playing = false;
}

async function ask(text) {
  if (busy) return;
  busy = true;
  const mode = $("mode").value;
  $("status").textContent = mode === "live" ? "Claude is writing the scene…" : "Rehearsal…";
  $("caption").innerHTML = `<b>You:</b> ${esc(text)}`;
  const t0 = performance.now();
  let first = true;
  try {
    const res = await api("/api/turn", { text, mode });
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let nl;
      while ((nl = buf.indexOf("\n")) >= 0) {
        const msg = JSON.parse(buf.slice(0, nl));
        buf = buf.slice(nl + 1);
        if (msg.type === "line") {
          if (first) {
            $("status").textContent = `First voice after ${((performance.now() - t0) / 1000).toFixed(1)} s`;
            first = false;
          }
          queue.push(msg.line);
          playQueue();
        } else if (msg.type === "draft") {
          state.drafts.push(msg.draft);
        } else if (msg.type === "done") {
          const u = msg.usage;
          if (u) $("status").textContent += ` · ${u.input_tokens + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0)} in / ${u.output_tokens} out tokens`;
        } else if (msg.type === "error") {
          $("status").textContent = msg.message;
          queue.push({ speaker: "gaston", text: "Sorry, I lost the connection to my team. Check the message at the bottom right.", action: { type: "none" } });
          playQueue();
        }
      }
    }
  } catch (err) {
    $("status").textContent = `Can't reach the server: ${err.message}`;
  } finally {
    busy = false;
  }
}

$("ask").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $("text").value.trim() || "Gaston, give me the morning brief.";
  $("text").value = "";
  ask(text);
});

// ---------- Ear: Chrome speech recognition (free) ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SR) {
  const rec = new SR();
  rec.lang = "en-US";
  rec.interimResults = true;
  let finalText = "";
  rec.onresult = (e) => {
    finalText = Array.from(e.results).map((r) => r[0].transcript).join(" ");
    $("text").value = finalText;
  };
  rec.onend = () => {
    $("mic").classList.remove("listening");
    if (finalText.trim()) {
      $("text").value = "";
      ask(finalText.trim());
    }
    finalText = "";
  };
  const start = () => {
    speechSynthesis.cancel();
    finalText = "";
    $("mic").classList.add("listening");
    try { rec.start(); } catch {}
  };
  const stop = () => { try { rec.stop(); } catch {} };
  $("mic").addEventListener("pointerdown", start);
  $("mic").addEventListener("pointerup", stop);
  $("mic").addEventListener("pointerleave", () => $("mic").classList.contains("listening") && stop());
  // Space bar = push to talk (when not typing)
  document.addEventListener("keydown", (e) => { if (e.code === "Space" && document.activeElement !== $("text") && !e.repeat) { e.preventDefault(); start(); } });
  document.addEventListener("keyup", (e) => { if (e.code === "Space" && document.activeElement !== $("text")) stop(); });
} else {
  $("mic").disabled = true;
  $("mic").title = "Voice input needs Chrome";
}

// ---------- Controls ----------
$("voiceToggle").onclick = () => {
  voicesOn = !voicesOn;
  if (!voicesOn) speechSynthesis.cancel();
  $("voiceToggle").textContent = voicesOn ? "🔊 Voices on" : "🔇 Voices off";
};
$("reset").onclick = async () => {
  await api("/api/reset");
  speechSynthesis.cancel();
  queue.length = 0;
  state.drafts = [];
  renderDrafts();
  hideNumber();
  $("window").hidden = true;
  $("caption").textContent = "New meeting. Say “Gaston, give me the morning brief.”";
};

// ---------- Start ----------
(async () => {
  state = await (await fetch("/api/state")).json();
  team = Object.fromEntries(state.team.map((a) => [a.id, a]));
  renderTiles();
  renderDrafts();
  renderFlags();
  const live = $("mode").querySelector('option[value="live"]');
  if (!state.liveAvailable) {
    live.disabled = true;
    live.textContent = "Live (add your key in .env)";
  }
  $("mode").value = state.defaultMode;
  $("status").textContent = state.liveAvailable ? "Live mode: Claude API key found." : "Rehearsal mode: no API key needed.";
})();
