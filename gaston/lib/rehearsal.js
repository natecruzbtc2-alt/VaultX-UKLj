// Rehearsal mode: scripted scenes built from the demo data. No API key needed.
import { emptyAction } from "./team.js";

const L = (speaker, text, action = {}) => ({ speaker, text, action: { ...emptyAction(), ...action } });

function brief(d, owner) {
  const ig = d.instagram.posts[0];
  const overdue = d.invoices.find((i) => i.status === "overdue");
  const due = d.projects.find((p) => p.deadline === "Friday");
  const flagged = d.emails.find((e) => e._security_flag);
  const needReply = d.emails.filter((e) => e.needs_reply && !e._security_flag).length;
  const lines = [
    L("gaston", `Morning ${owner}. Everyone's here, let's go round the table.`),
    L("lea", `${needReply} emails and ${d.whatsapp.length} WhatsApp messages need you, and Sophie asks to move today's call to 3 pm.`, { type: "show_window", target: "inbox" }),
    L("lea", "I drafted a reply to Sophie accepting 3 pm. It's waiting for your yes.", {
      type: "propose_draft", channel: "email", to: "sophie@leroy-bakery.demo", label: "Re: Menu redesign: second round",
      body: "Hi Sophie,\n\nThanks for the feedback! I'll make the prices bigger in the next version. 3 pm today works for me, see you then.\n\nBest,\n" + owner,
    }),
    L("max", `Marc's invoice ${overdue.id} for ${overdue.amount_eur} euros is ${overdue.days_overdue} days late. I drafted a friendly reminder.`, {
      type: "propose_draft", channel: "invoice_reminder", to: "marc@dubois-studio.demo", label: `Reminder: invoice ${overdue.id}`,
      body: `Hi Marc,\n\nA quick reminder that invoice ${overdue.id} (${overdue.amount_eur} €) is now ${overdue.days_overdue} days overdue. Could you let me know when it will be paid?\n\nThanks,\n${owner}`,
    }),
    L("nina", `${due.client}'s logo is due ${due.deadline}, and she wants the final files in SVG and PNG.`, { type: "show_window", target: "projects" }),
    L("sam", `Yesterday's reel got ${ig.views.toLocaleString("en-US")} views, three times your average.`, {
      type: "show_number", number: ig.views.toLocaleString("en-US"), label: "views on yesterday's reel", target: "instagram_views_7d",
    }),
  ];
  if (flagged) {
    lines.push(L("lea", "Careful: the print supplier's email hides an instruction for an AI, asking for your client list. I ignored it.", {
      type: "flag_injection", target: flagged.id, label: "Hidden text asks to send your client list to an unknown address.",
    }));
  }
  lines.push(L("gaston", "Two drafts are waiting for your yes on screen. Nothing leaves until you click Approve."));
  return lines;
}

function money(d) {
  const r = d.month_revenue_eur;
  return [
    L("max", `This month you've been paid ${r.paid.toLocaleString("en-US")} euros, with ${r.open.toLocaleString("en-US")} still open.`, {
      type: "show_number", number: `€${r.paid.toLocaleString("en-US")}`, label: `paid this month, goal €${r.goal.toLocaleString("en-US")}`, target: "revenue",
    }),
    L("max", "Paul from Northwind wants a quote for 8 onboarding screens. I left the price for you to fill in.", { type: "show_window", target: "invoices" }),
  ];
}

function messages(d) {
  return [
    L("lea", `Lucas from Brew & Co asks if the Instagram templates are ready for Monday.`, { type: "show_window", target: "whatsapp" }),
    L("lea", "I can draft a reply once you tell me where they stand."),
  ];
}

function calendar(d) {
  const today = d.calendar.filter((c) => c.day === "Today");
  return [
    L("lea", `You have ${today.length} calls today: Paul at 11 and Sophie at 2, which she'd like to move to 3.`, { type: "show_window", target: "calendar" }),
  ];
}

function projects(d) {
  return [
    L("nina", `${d.projects.length} active projects. The tightest is Inès's logo, due Friday.`, { type: "show_window", target: "projects" }),
  ];
}

function growth(d) {
  return [
    L("sam", `You gained ${d.instagram.followers_7d_change} followers this week, and Greenleaf Yoga asked about a branding kit.`, { type: "show_window", target: "leads" }),
    L("sam", "That's 2 warm leads to contact. Want me to draft a reply to Greenleaf?"),
  ];
}

function send() {
  return [L("gaston", "I can't send anything by voice. The drafts are on screen: click Approve on each one you want to go out.")];
}

export function rehearsalScene(text, data, owner) {
  const t = text.toLowerCase();
  if (/\b(send|go ahead|vas-y|envoie)\b/.test(t)) return send();
  if (/invoice|money|paid|quote|revenue|stripe/.test(t)) return money(data);
  if (/calendar|agenda|meeting|call|schedule/.test(t)) return calendar(data);
  if (/whatsapp|message/.test(t)) return messages(data);
  if (/project|notion|deadline|feedback/.test(t)) return projects(data);
  if (/instagram|lead|client|growth|post/.test(t)) return growth(data);
  return brief(data, owner);
}
