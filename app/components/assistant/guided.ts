/**
 * Guided (rule-based) mode for the Dawood Pipe Assistant.
 * Pure functions only: given the current state and the user's input, return the
 * new state and the bot's replies. All pipe facts come from app/data/pipes.ts.
 */
import {
  CONSULTANT_NOTE,
  FAQ,
  NO_TRUCK_DATA,
  SELECTOR_APPLICATIONS,
  SIZES,
  type ClassId,
  type LengthUnit,
  buildRecommendation,
  dataSheetUrl,
  getSelectorApplication,
  getSize,
  pipesForLength,
  quantityWorking,
  recommendClass,
  sizeLabel,
  truckloads,
  upgradeClass
} from "../../data/pipes";

export interface Chip {
  label: string;
  value: string;
}

export interface Card {
  title: string;
  rows: [string, string][];
  note?: string;
}

export interface BotMessage {
  text?: string;
  card?: Card;
  chips?: Chip[];
  action?: { label: string; href: string };
}

export type Flow = "idle" | "find" | "qty" | "quote";

export interface Collected {
  appId?: string;
  sizeIn?: number;
  traffic?: boolean;
  deep?: boolean;
  classId?: ClassId;
  classAsked?: boolean;
  length?: number;
  unit?: LengthUnit;
  pipes?: number;
  name?: string;
  phone?: string;
  project?: string;
  quantityText?: string;
}

export interface GuidedState {
  flow: Flow;
  step: string;
  data: Collected;
}

export const initialState: GuidedState = { flow: "idle", step: "", data: {} };

export const MENU_CHIPS: Chip[] = [
  { label: "🔍 Find the right pipe", value: "__find" },
  { label: "🧮 Calculate quantity", value: "__qty" },
  { label: "🧪 Testing & certificates", value: "__testing" },
  { label: "💬 Get a quotation", value: "__quote" }
];

const APP_CHIPS: Chip[] = SELECTOR_APPLICATIONS.map((a) => ({ label: a.label, value: `__app:${a.id}` }));
const SIZE_CHIPS: Chip[] = SIZES.map((s) => ({ label: `${s.in}"`, value: `__size:${s.in}` }));
const YES_NO: Chip[] = [
  { label: "Yes", value: "__yes" },
  { label: "No", value: "__no" }
];
const UNIT_CHIPS: Chip[] = [
  { label: "Metres", value: "__unit:m" },
  { label: "Feet", value: "__unit:ft" }
];
const CLASS_CHIPS: Chip[] = [
  { label: "Class II", value: "__class:II" },
  { label: "Class III", value: "__class:III" },
  { label: "Class IV", value: "__class:IV" },
  { label: "Not sure", value: "__class:?" }
];

// ---------- parsing helpers ----------

const norm = (s: string) => s.toLowerCase().replace(/[’`]/g, "'").trim();

function has(text: string, words: (string | RegExp)[]): boolean {
  return words.some((w) => (typeof w === "string" ? text.includes(w) : w.test(text)));
}

export function parseApplication(t: string): string | undefined {
  if (has(t, ["culvert", /\broads?\b/, "highway", "sarak", "sadak", "motorway", "pulia"])) return "culvert";
  if (has(t, ["sewer", "sewage", "gutter", "sewerage", "seweraj"])) return "sewerage";
  if (has(t, ["nala", "nallah", "nalla", "storm", "drain", "barish", "rain", "baarish"])) return "storm";
  if (has(t, ["irrigation", "canal", "nehar", "nahar", "khet", "farm", "water course", "watercourse", "zameen"])) return "irrigation";
  if (has(t, ["cable", "duct", "bijli", "electric", "fibre", "fiber", "telecom", "wiring"])) return "cable";
  return undefined;
}

export function parseSize(t: string): number | undefined {
  const m =
    t.match(/(\d{2})\s*(?:"|''|”|inch(?:es)?|in\b|inch\b|dia)/) ??
    t.match(/(?:dia(?:meter)?|size|inch)\s*(\d{2})\b/);
  if (m) {
    const n = Number(m[1]);
    if (getSize(n)) return n;
  }
  const mm = t.match(/(\d{3,4})\s*mm/);
  if (mm) {
    // Nominal diameter in mm = inches × 25 (300 mm = 12", 1200 mm = 48").
    const found = SIZES.find((s) => s.in * 25 === Number(mm[1]));
    if (found) return found.in;
  }
  const bare = t.match(/^\s*(\d{2})\s*$/);
  if (bare && getSize(Number(bare[1]))) return Number(bare[1]);
  return undefined;
}

export function parseLength(t: string): { length: number; unit?: LengthUnit } | undefined {
  const m = t.match(/(\d+(?:[.,]\d+)?)\s*(m\b|mtr|metre|meter|ft\b|feet|foot|fit\b)/);
  if (m) {
    const length = Number(m[1].replace(",", "."));
    const unit: LengthUnit = /^(ft|feet|foot|fit)/.test(m[2]) ? "ft" : "m";
    if (length > 0) return { length, unit };
  }
  return undefined;
}

function parseYesNo(t: string): boolean | undefined {
  if (has(t, [/^(yes|y|haan|han|ji|jee|ha|g)\b/, "guzr", "guzar", "trucks", "traffic", "heavy"])) return true;
  if (has(t, [/^(no|n|nahi|nahin|nai|na)\b/, "nahi", "nahin"])) return false;
  return undefined;
}

// ---------- card builders ----------

function recommend(data: Collected): { classId: ClassId; card: Card; extra?: string } | undefined {
  if (!data.appId || !data.sizeIn) return undefined;
  const size = getSize(data.sizeIn);
  if (!size) return undefined;
  const base = recommendClass(data.appId, size.in);
  // Road culverts already assume traffic loading; traffic only upgrades other uses.
  const upgrade = (data.traffic && data.appId !== "culvert") || data.deep ? 1 : 0;
  const classId = upgradeClass(base, upgrade);
  const rec = buildRecommendation(classId, size);
  const rows: [string, string][] = [
    ["Diameter", sizeLabel(size)],
    ["Wall", rec.wall],
    ["D-Load", rec.dLoad],
    ["Joint · Length", `${rec.joint} · ${rec.lengthFt} ft`]
  ];
  const notes: string[] = [];
  if (data.length && data.unit) {
    const pipes = pipesForLength(data.length, data.unit);
    rows.push(["Quantity", `≈ ${pipes} pipes`]);
    const trucks = truckloads(pipes, size);
    rows.push(["Transport", trucks ? `≈ ${trucks} truckloads` : "To be confirmed"]);
    notes.push(quantityWorking(data.length, data.unit));
    notes.push(trucks ? `${size.pipesPerTruck} pipes per truck.` : NO_TRUCK_DATA);
  }
  notes.push(CONSULTANT_NOTE);
  const extra =
    classId !== "IV"
      ? "For very deep burial or heavy highway loading, Class IV (Wall C) may be needed. Would you like a quotation?"
      : "Would you like a quotation for this pipe?";
  return {
    classId,
    card: { title: `Recommended: ASTM C-76 Class ${classId}`, rows, note: notes.join(" ") },
    extra
  };
}

function quantityCard(data: Collected): Card | undefined {
  if (!data.length || !data.unit) return undefined;
  const pipes = pipesForLength(data.length, data.unit);
  const rows: [string, string][] = [
    ["Length", `${data.length} ${data.unit === "m" ? "m" : "ft"}`],
    ["Pipe length", "8 ft each"],
    ["Quantity", `≈ ${pipes} pipes`]
  ];
  const notes = [quantityWorking(data.length, data.unit)];
  const size = data.sizeIn ? getSize(data.sizeIn) : undefined;
  if (size) {
    rows.unshift(["Diameter", sizeLabel(size)]);
    const trucks = truckloads(pipes, size);
    rows.push(["Transport", trucks ? `≈ ${trucks} truckloads` : "To be confirmed"]);
    notes.push(trucks ? `${size.pipesPerTruck} pipes per truck.` : NO_TRUCK_DATA);
  }
  return { title: "Quantity estimate", rows, note: notes.join(" ") };
}

// ---------- WhatsApp summary ----------

export function summaryMessage(data: Collected): string {
  const parts: string[] = [];
  const app = data.appId ? getSelectorApplication(data.appId)?.label : undefined;
  if (data.name) parts.push(`Name: ${data.name}`);
  if (data.phone) parts.push(`Phone: ${data.phone}`);
  if (data.project) parts.push(`Project/Location: ${data.project}`);
  if (app) parts.push(`Application: ${app}`);
  if (data.sizeIn) parts.push(`Diameter: ${data.sizeIn}"`);
  if (data.classId) parts.push(`Class: ASTM C-76 Class ${data.classId}`);
  if (data.quantityText) parts.push(`Quantity: ${data.quantityText}`);
  else if (data.pipes) parts.push(`Quantity: approx. ${data.pipes} pipes`);
  if (!parts.length) return "Assalam o Alaikum, I need information about RCC pipes.";
  return `Assalam o Alaikum, I need a quotation for RCC pipes.\n${parts.join("\n")}`;
}

// ---------- flow starters ----------

function startFind(state: GuidedState): [GuidedState, BotMessage[]] {
  const data = { ...state.data, traffic: undefined, deep: undefined };
  if (data.appId && data.sizeIn) return [{ flow: "find", step: "traffic", data }, [askTraffic()]];
  if (data.appId) return [{ flow: "find", step: "size", data }, [askSize()]];
  return [{ flow: "find", step: "app", data }, [{ text: "Great! What will the pipes be used for?", chips: APP_CHIPS }]];
}

const askSize = (): BotMessage => ({ text: "Which diameter do you need?", chips: SIZE_CHIPS });
const askTraffic = (): BotMessage => ({ text: "Will vehicles pass over the pipe line?", chips: YES_NO });
const askDeep = (): BotMessage => ({ text: "Is the burial depth more than 3 m?", chips: YES_NO });

function startQty(state: GuidedState): [GuidedState, BotMessage[]] {
  return [
    { flow: "qty", step: "length", data: state.data },
    [{ text: "What is the total pipeline length? For example: 350 m or 1200 ft." }]
  ];
}

function finishRecommendation(state: GuidedState): [GuidedState, BotMessage[]] {
  const r = recommend(state.data);
  if (!r) return [{ ...initialState, data: state.data }, [{ text: "Let me connect you to our team.", chips: MENU_CHIPS }]];
  const data = { ...state.data, classId: r.classId };
  if (data.length && data.unit) data.pipes = pipesForLength(data.length, data.unit);
  return [
    { flow: "idle", step: "", data },
    [
      { card: r.card },
      {
        text: r.extra,
        chips: [
          { label: "💬 Get a quotation", value: "__quote" },
          ...(data.pipes ? [] : [{ label: "🧮 Calculate quantity", value: "__qty" }])
        ]
      }
    ]
  ];
}

function faq(key: keyof typeof FAQ, state: GuidedState): [GuidedState, BotMessage[]] {
  return [state, [{ text: FAQ[key], chips: MENU_CHIPS }]];
}

/** Detailed dimensions are only shared via the technical data sheet (no numbers in the chat). */
function dataSheetReply(state: GuidedState): [GuidedState, BotMessage[]] {
  return [
    state,
    [
      {
        text: FAQ.dataSheet,
        action: { label: "Request Data Sheet on WhatsApp", href: dataSheetUrl() },
        chips: MENU_CHIPS
      }
    ]
  ];
}

function quoteNext(state: GuidedState): [GuidedState, BotMessage[]] {
  const d = state.data;
  if (!d.name) return [{ ...state, step: "name" }, [{ text: "May I have your name?" }]];
  if (!d.phone) return [{ ...state, step: "phone" }, [{ text: `Thanks ${d.name}. What is your phone / WhatsApp number?` }]];
  if (!d.project) return [{ ...state, step: "project" }, [{ text: "What is the project name and location?" }]];
  if (!d.sizeIn) return [{ ...state, step: "size" }, [askSize()]];
  if (!d.classId && !d.classAsked)
    return [{ ...state, step: "class" }, [{ text: "Which pipe class do you need?", chips: CLASS_CHIPS }]];
  if (!d.quantityText && !d.pipes)
    return [{ ...state, step: "quantity" }, [{ text: "How many pipes, or what total length? (e.g. 150 pipes or 350 m)" }]];
  const lines: [string, string][] = [
    ["Name", d.name],
    ["Phone", d.phone],
    ["Project", d.project],
    ["Diameter", `${d.sizeIn}"`],
    ["Class", d.classId === undefined ? "To be advised" : `ASTM C-76 Class ${d.classId}`],
    ["Quantity", d.quantityText ?? `≈ ${d.pipes} pipes`]
  ];
  return [
    { flow: "idle", step: "", data: d },
    [
      { card: { title: "Your quotation request", rows: lines, note: "Rates are shared on WhatsApp or in a formal quotation." } },
      { text: "Tap below to send these details to our team on WhatsApp. We reply quickly." }
    ]
  ];
}

// ---------- main entry ----------

export function respond(state: GuidedState, rawInput: string): [GuidedState, BotMessage[]] {
  const input = rawInput.trim();
  const t = norm(input);

  // Global commands
  if (t === "__menu" || has(t, [/^(menu|start over|restart|cancel|reset)$/])) {
    return [{ ...initialState, data: state.data }, [{ text: "Sure. How can I help?", chips: MENU_CHIPS }]];
  }
  if (t === "__find") return startFind({ ...state, data: { ...state.data, appId: undefined, sizeIn: undefined } });
  if (t === "__qty") return startQty(state);
  if (t === "__quote") return quoteNext({ flow: "quote", step: "", data: state.data });
  if (t === "__testing") {
    return [state, [{ text: `${FAQ.testing}\n\n${FAQ.concrete}`, chips: MENU_CHIPS }]];
  }

  // Inside a flow
  if (state.flow === "find") {
    const d = { ...state.data };
    if (state.step === "app") {
      const appId = t.startsWith("__app:") ? t.slice(6) : parseApplication(t);
      if (!appId) return [state, [{ text: "Please choose one of these:", chips: APP_CHIPS }]];
      d.appId = appId;
      const size = parseSize(t);
      if (size) d.sizeIn = size;
      return d.sizeIn ? [{ flow: "find", step: "traffic", data: d }, [askTraffic()]] : [{ flow: "find", step: "size", data: d }, [askSize()]];
    }
    if (state.step === "size") {
      const size = t.startsWith("__size:") ? Number(t.slice(7)) : parseSize(t);
      if (!size || !getSize(size)) return [state, [{ text: 'We make 12" to 48". Please pick a size:', chips: SIZE_CHIPS }]];
      d.sizeIn = size;
      return [{ flow: "find", step: "traffic", data: d }, [askTraffic()]];
    }
    if (state.step === "traffic") {
      const yn = t === "__yes" ? true : t === "__no" ? false : parseYesNo(t);
      if (yn === undefined) return [state, [askTraffic()]];
      d.traffic = yn;
      return [{ flow: "find", step: "deep", data: d }, [askDeep()]];
    }
    if (state.step === "deep") {
      const yn = t === "__yes" ? true : t === "__no" ? false : parseYesNo(t);
      if (yn === undefined) return [state, [askDeep()]];
      d.deep = yn;
      return finishRecommendation({ flow: "find", step: "", data: d });
    }
  }

  if (state.flow === "qty") {
    const d = { ...state.data };
    if (state.step === "length") {
      const len = parseLength(t);
      const num = t.match(/(\d+(?:[.,]\d+)?)/);
      if (len?.unit) {
        d.length = len.length;
        d.unit = len.unit;
      } else if (num) {
        d.length = Number(num[1].replace(",", "."));
        return [{ flow: "qty", step: "unit", data: d }, [{ text: `Is ${d.length} in metres or feet?`, chips: UNIT_CHIPS }]];
      } else {
        return [state, [{ text: "Please type the length as a number, e.g. 350 m or 1200 ft." }]];
      }
      const size = parseSize(t);
      if (size) d.sizeIn = size;
    } else if (state.step === "unit") {
      if (t === "__unit:m" || has(t, [/^m/, "metre", "meter"])) d.unit = "m";
      else if (t === "__unit:ft" || has(t, ["ft", "feet", "foot"])) d.unit = "ft";
      else return [state, [{ text: "Metres or feet?", chips: UNIT_CHIPS }]];
    } else if (state.step === "size") {
      const size = t.startsWith("__size:") ? Number(t.slice(7)) : parseSize(t);
      if (size && getSize(size)) d.sizeIn = size;
      else if (t !== "__skip") return [state, [{ text: "Please pick a size:", chips: SIZE_CHIPS }]];
      const card = quantityCard(d);
      return [{ flow: "idle", step: "", data: d }, [{ card }, { text: "Anything else?", chips: MENU_CHIPS }]];
    }
    if (d.length && d.unit) {
      d.pipes = pipesForLength(d.length, d.unit);
      if (!d.sizeIn) {
        return [
          { flow: "qty", step: "size", data: d },
          [
            { card: quantityCard(d) },
            { text: "Which diameter? I can estimate truckloads too.", chips: [...SIZE_CHIPS, { label: "Skip", value: "__skip" }] }
          ]
        ];
      }
      return [
        { flow: "idle", step: "", data: d },
        [{ card: quantityCard(d) }, { text: "Would you like a quotation for this quantity?", chips: MENU_CHIPS }]
      ];
    }
  }

  if (state.flow === "quote") {
    const d = { ...state.data };
    switch (state.step) {
      case "name":
        if (input.length < 2) return [state, [{ text: "Please type your name." }]];
        d.name = input.slice(0, 80);
        break;
      case "phone": {
        const digits = input.replace(/[^\d+]/g, "");
        if (digits.replace(/\D/g, "").length < 10) return [state, [{ text: "Please type a valid phone number, e.g. 0300 1234567." }]];
        d.phone = input.slice(0, 40);
        break;
      }
      case "project":
        if (input.length < 2) return [state, [{ text: "Please type the project name or location." }]];
        d.project = input.slice(0, 160);
        break;
      case "size": {
        const size = t.startsWith("__size:") ? Number(t.slice(7)) : parseSize(t);
        if (!size || !getSize(size)) return [state, [askSize()]];
        d.sizeIn = size;
        break;
      }
      case "class": {
        const m = t.match(/__class:(ii|iii|iv|\?)/) ?? t.match(/\b(iv|iii|ii|4|3|2)\b/);
        const unsure = has(t, ["not sure", "pata nahi", "nahi pata", "advise", "don't know", "dont know"]);
        if (!m && !unsure) return [state, [{ text: "Please choose a class:", chips: CLASS_CHIPS }]];
        const map: Record<string, ClassId | undefined> = { ii: "II", iii: "III", iv: "IV", "2": "II", "3": "III", "4": "IV" };
        d.classId = m ? map[m[1]] : undefined;
        d.classAsked = true; // "Not sure" → team will advise; don't ask again.
        break;
      }
      case "quantity": {
        const len = parseLength(t);
        if (len?.unit) {
          d.length = len.length;
          d.unit = len.unit;
          d.pipes = pipesForLength(len.length, len.unit);
          d.quantityText = `${len.length} ${len.unit} (≈ ${d.pipes} pipes)`;
        } else if (input.length) {
          d.quantityText = input.slice(0, 80);
        } else {
          return [state, [{ text: "Please type the quantity." }]];
        }
        break;
      }
    }
    return quoteNext({ ...state, data: d });
  }

  // ---------- idle: free text ----------
  return freeText(state, t);
}

function freeText(state: GuidedState, t: string): [GuidedState, BotMessage[]] {
  const d = { ...state.data };
  const appId = parseApplication(t);
  const size = parseSize(t);
  const len = parseLength(t);
  if (appId) d.appId = appId;
  if (size) d.sizeIn = size;
  if (len?.unit) {
    d.length = len.length;
    d.unit = len.unit;
  }
  if (has(t, ["truck", "traffic", "gaari", "gari", "vehicle", "guzr", "guzar", "heavy"])) d.traffic = true;
  if (has(t, ["deep", "gehra", "gehri", "gehrai", "gehrae"])) d.deep = true;

  // Pricing first: never quote prices.
  if (has(t, [/\bprices?\b/, /\brates?\b/, /\bcosts?\b/, "qeemat", "keemat", "kitne ka", "kitne ki", "kitne mein", "discount", "paisa", "paise", "rupee", /\brs\.?\s/])) {
    return [{ ...initialState, data: d }, [{ text: FAQ.rates, chips: [{ label: "💬 Get a quotation", value: "__quote" }, ...MENU_CHIPS.slice(0, 2)] }]];
  }

  // Wall thickness, dimensions, steel details, size chart: never give numbers, offer the data sheet.
  if (
    has(t, [
      "thickness", "thick", "motai", "mota", "dimension", "size chart", "data sheet", "datasheet",
      "specification sheet", "spec sheet", "drawing", "steel", "sariya", "sarya", "cage", "reinforcement",
      "wall a", "wall b", "wall c"
    ])
  )
    return dataSheetReply({ ...state, data: d });

  // Enough info for a direct recommendation (e.g. "road culvert 24 inch 350 metre, trucks guzrenge")
  if (d.appId && d.sizeIn) {
    return finishRecommendation({ flow: "find", step: "", data: d });
  }

  if (has(t, ["truckload", "truck load", "kitne truck", "how many truck", "per truck", "loading"])) {
    if (d.sizeIn) {
      const s = getSize(d.sizeIn)!;
      return [
        { ...initialState, data: d },
        [{ text: s.pipesPerTruck ? `About ${s.pipesPerTruck} pipes of ${s.in}" fit on one truck.` : NO_TRUCK_DATA, chips: MENU_CHIPS }]
      ];
    }
    return [{ flow: "qty", step: "size", data: d }, [{ text: "Which diameter? I'll tell you the pipes per truck.", chips: SIZE_CHIPS }]];
  }

  if (has(t, ["quote", "quotation", "offer", "order"])) return quoteNext({ flow: "quote", step: "", data: d });
  if (len?.unit || has(t, ["kitne pipe", "kitne", "how many", "quantity", "calculate", "length", "lambai"])) {
    if (len?.unit) return respond({ flow: "qty", step: "length", data: d }, `${len.length} ${len.unit}`);
    return startQty({ ...state, data: d });
  }

  if (has(t, ["test", "d-load", "dload", "three-edge", "bearing"])) return faq("testing", state);
  if (has(t, ["concrete", "cement", "strength", "absorption", "cube", "cylinder"])) return faq("concrete", state);
  if (has(t, ["certificate", "report", "third party", "third-party", "lab"])) return faq("certificates", state);
  if (has(t, ["deliver", "transport", "shipping", "bhej", "pohncha", "site par"])) return faq("delivery", state);
  if (has(t, ["payment", "gst", "tax", "advance", "credit", "invoice"])) return faq("payment", state);
  if (has(t, ["phase", "schedule", "timeline", "bulk", "big project"])) return faq("phased", state);
  if (has(t, ["address", "location", "located", "kahan", "kahaan", "where are you", "where is", "map", "direction", "pata", "kathore", "super highway"]))
    return faq("location", state);
  if (has(t, ["visit", "inspect", "factory", "dekhna", "aana"])) return faq("visit", state);

  if (d.appId) return startFind({ ...state, data: d });
  if (d.sizeIn) {
    return [{ flow: "find", step: "app", data: d }, [{ text: `Got it, ${d.sizeIn}". What will the pipes be used for?`, chips: APP_CHIPS }]];
  }
  if (has(t, ["pipe", "chahiye", "chahye", "chaiye", "recommend", "which class", "kaunsa", "konsa", "kon sa", "kaun sa", "class", "inch", "nala", "sewerage", "culvert"])) {
    return startFind({ ...state, data: d });
  }
  if (has(t, [/^(hi|hello|salam|assalam|aoa|hey|asalam)/])) {
    return [state, [{ text: "Wa Alaikum Assalam! How can I help with your project?", chips: MENU_CHIPS }]];
  }
  if (has(t, [/^(thanks|thank you|shukriya|shukria|jazakallah)/])) {
    return [state, [{ text: "You're welcome! Anything else I can help with?", chips: MENU_CHIPS }]];
  }

  return [
    state,
    [{ text: "I'm not sure about that one. Choose an option below, or continue on WhatsApp to talk to our team.", chips: MENU_CHIPS }]
  ];
}

/** Build a card from an AI recommendation using authoritative data (never trust AI numbers). */
export function cardFromAi(rec: { class?: string; diameter_in?: number; length?: number; unit?: string }): Card | undefined {
  const cls = String(rec.class ?? "").toUpperCase().replace("CLASS", "").trim() as ClassId;
  if (!["II", "III", "IV"].includes(cls) || !rec.diameter_in || !getSize(rec.diameter_in)) return undefined;
  const data: Collected = {
    sizeIn: rec.diameter_in,
    classId: cls,
    length: rec.length && rec.length > 0 ? rec.length : undefined,
    unit: rec.unit === "ft" ? "ft" : rec.unit === "m" ? "m" : undefined
  };
  const size = getSize(rec.diameter_in)!;
  const r = buildRecommendation(cls, size);
  const rows: [string, string][] = [
    ["Diameter", sizeLabel(size)],
    ["Wall", r.wall],
    ["D-Load", r.dLoad],
    ["Joint · Length", `${r.joint} · ${r.lengthFt} ft`]
  ];
  const notes: string[] = [];
  if (data.length && data.unit) {
    const pipes = pipesForLength(data.length, data.unit);
    const trucks = truckloads(pipes, size);
    rows.push(["Quantity", `≈ ${pipes} pipes`], ["Transport", trucks ? `≈ ${trucks} truckloads` : "To be confirmed"]);
    notes.push(quantityWorking(data.length, data.unit), trucks ? `${size.pipesPerTruck} pipes per truck.` : NO_TRUCK_DATA);
  }
  notes.push(CONSULTANT_NOTE);
  return { title: `Recommended: ASTM C-76 Class ${cls}`, rows, note: notes.join(" ") };
}
