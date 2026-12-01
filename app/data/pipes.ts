import data from "./pipe-data.json";

export type ClassId = "II" | "III" | "IV";

export interface PipeClass {
  id: ClassId;
  name: string;
  wall: "B" | "C";
  dLoad: string;
  method: string;
  methodShort: string;
  description: string;
}

/** Per-size data. Wall thickness and other detailed dimensions are deliberately NOT on the site
 *  (shared via the technical data sheet on request). */
export interface PipeSize {
  in: number;
  joint: string;
  pipesPerTruck: number | null;
}

export interface SelectorApplication {
  id: string;
  label: string;
  rule: { maxIn: number; class: ClassId }[];
}

export interface Application {
  icon: string;
  title: string;
  text: string;
  classes: string;
  range: string;
  detail: string;
}

export const COMPANY = data.company;
export const FOUNDED = data.company.founded;
export const PIPE_LENGTH_FT = data.company.pipeLengthFt;
export const CLASSES = data.classes as PipeClass[];
export const SIZES = data.sizes as PipeSize[];
export const SELECTOR_APPLICATIONS = data.selectorApplications as SelectorApplication[];
export const APPLICATIONS = data.applications as Application[];
export const FAQ = data.faq;
export const CONSULTANT_NOTE = data.assistantRules.consultantNote;
export const NO_TRUCK_DATA = data.assistantRules.noTruckData;

export const CLASS_ORDER: ClassId[] = ["II", "III", "IV"];

export function yearsSinceFounded(now: Date = new Date()): number {
  return now.getFullYear() - FOUNDED;
}

export function getClass(id: ClassId): PipeClass {
  return CLASSES.find((c) => c.id === id) ?? CLASSES[0];
}

/** URL slug for a class page, e.g. "III" → "class-iii". */
export function classSlug(id: ClassId): string {
  return `class-${id.toLowerCase()}`;
}

export function getClassBySlug(slug: string): PipeClass | undefined {
  return CLASSES.find((c) => classSlug(c.id) === slug);
}

/** Classes named in an application's "Class II / III" label. */
export function classesInLabel(label: string): ClassId[] {
  return label
    .replace(/Class/g, "")
    .split("/")
    .map((s) => s.trim())
    .filter((s): s is ClassId => s === "II" || s === "III" || s === "IV");
}

export function getSize(inches: number): PipeSize | undefined {
  return SIZES.find((s) => s.in === inches);
}

export function getSelectorApplication(id: string): SelectorApplication | undefined {
  return SELECTOR_APPLICATIONS.find((a) => a.id === id);
}

/** Base recommendation from application + diameter (section 4 rules). */
export function recommendClass(applicationId: string, inches: number): ClassId {
  const app = getSelectorApplication(applicationId);
  if (!app) return "II";
  const match = app.rule.find((r) => inches <= r.maxIn);
  return (match ?? app.rule[app.rule.length - 1]).class;
}

/** Upgrade by one class per step, capped at Class IV. */
export function upgradeClass(id: ClassId, steps: number): ClassId {
  const idx = Math.min(CLASS_ORDER.indexOf(id) + Math.max(steps, 0), CLASS_ORDER.length - 1);
  return CLASS_ORDER[idx];
}

/** Wall type as a word only, e.g. "Type B" (no thickness). */
export function wallFor(classId: ClassId): string {
  return `Type ${getClass(classId).wall}`;
}

export function sizeLabel(size: PipeSize): string {
  return `${size.in}"`;
}

/** WhatsApp link requesting the technical data sheet. */
export function dataSheetUrl(): string {
  return whatsappUrl(data.company.dataSheetMessage);
}

export interface Recommendation {
  classId: ClassId;
  className: string;
  size: PipeSize;
  wall: string;
  dLoad: string;
  method: string;
  joint: string;
  lengthFt: number;
}

export function buildRecommendation(classId: ClassId, size: PipeSize): Recommendation {
  const cls = getClass(classId);
  return {
    classId,
    className: `ASTM C-76 ${cls.name}`,
    size,
    wall: wallFor(classId),
    dLoad: cls.dLoad,
    method: cls.method,
    joint: size.joint,
    lengthFt: PIPE_LENGTH_FT
  };
}

export type LengthUnit = "m" | "ft";

export function pipesForLength(length: number, unit: LengthUnit): number {
  const feet = unit === "m" ? length * 3.28084 : length;
  return Math.ceil(feet / PIPE_LENGTH_FT);
}

export function quantityWorking(length: number, unit: LengthUnit): string {
  const pipes = pipesForLength(length, unit);
  return unit === "m"
    ? `${length} m × 3.28084 ÷ ${PIPE_LENGTH_FT} ft = ${pipes} pipes`
    : `${length} ft ÷ ${PIPE_LENGTH_FT} ft = ${pipes} pipes`;
}

export function truckloads(pipes: number, size: PipeSize): number | null {
  if (!size.pipesPerTruck) return null;
  return Math.ceil(pipes / size.pipesPerTruck);
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
}
