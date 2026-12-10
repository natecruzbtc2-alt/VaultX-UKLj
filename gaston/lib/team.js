// The team. Keep in step with EQUIPE.md.
export const TEAM = [
  { id: "gaston", name: "Gaston", role: "Chief of staff", color: "#e8b04b" },
  { id: "lea", name: "Léa", role: "Client messages & scheduling", color: "#5fb3f0" },
  { id: "max", name: "Max", role: "Money: quotes & invoices", color: "#5fd39a" },
  { id: "nina", name: "Nina", role: "Projects & feedback", color: "#c58cf2" },
  { id: "sam", name: "Sam", role: "Growth & Instagram", color: "#f27a8c" },
];

export const SPEAKERS = TEAM.map((a) => a.id);

export const WINDOWS = ["inbox", "whatsapp", "calendar", "invoices", "projects", "instagram", "leads"];

export const ACTION_TYPES = ["none", "show_window", "show_number", "propose_draft", "flag_injection"];

export const DRAFT_CHANNELS = ["email", "whatsapp", "instagram_dm", "invoice_reminder", "quote", "calendar_invite"];

// Structured output schema: one call returns the whole scene.
// Every field is required so the shape is always the same; unused fields are "".
export const SCENE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["lines"],
  properties: {
    lines: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["speaker", "text", "action"],
        properties: {
          speaker: { type: "string", enum: SPEAKERS },
          text: { type: "string" },
          action: {
            type: "object",
            additionalProperties: false,
            required: ["type", "target", "number", "label", "channel", "to", "body"],
            properties: {
              type: { type: "string", enum: ACTION_TYPES },
              target: { type: "string" },
              number: { type: "string" },
              label: { type: "string" },
              channel: { type: "string", enum: [...DRAFT_CHANNELS, ""] },
              to: { type: "string" },
              body: { type: "string" },
            },
          },
        },
      },
    },
  },
};

export const emptyAction = () => ({ type: "none", target: "", number: "", label: "", channel: "", to: "", body: "" });
