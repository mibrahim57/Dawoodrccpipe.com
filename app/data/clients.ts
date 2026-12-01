/**
 * Clients shown in the "Our Clients" section.
 * logo: path under /public (official logos only, see public/images/clients/SOURCES.md).
 * Without a logo, a typographic wordmark card (wordmark + sub) is shown.
 */
export type ClientGroup =
  | "Government & Public Bodies"
  | "Developers & Housing"
  | "Contractors & Consultants"
  | "Industry";

export interface Client {
  name: string;
  shortName: string;
  /** Main name on the wordmark card. */
  wordmark: string;
  /** Secondary line under the wordmark. */
  sub: string;
  group: ClientGroup;
  logo?: { src: string; width: number; height: number };
  website?: string;
}

export const CLIENT_GROUPS: ClientGroup[] = [
  "Government & Public Bodies",
  "Developers & Housing",
  "Contractors & Consultants",
  "Industry"
];

export const CLIENTS: Client[] = [
  // Government & Public Bodies
  {
    name: "Karachi Water & Sewerage Corporation (KW&SC)",
    shortName: "KW&SC",
    wordmark: "Karachi Water & Sewerage",
    sub: "Corporation",
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/kwsc.png", width: 273, height: 300 },
    website: "https://www.kwsc.gos.pk"
  },
  {
    name: "Karachi Development Authority (KDA)",
    shortName: "KDA",
    wordmark: "Karachi Development",
    sub: "Authority",
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/kda.png", width: 72, height: 72 },
    website: "https://www.kda.gos.pk"
  },
  {
    name: "Karachi Metropolitan Corporation (KMC)",
    shortName: "KMC",
    wordmark: "Karachi Metropolitan",
    sub: "Corporation",
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/kmc.png", width: 295, height: 79 },
    website: "https://kmc.gos.pk"
  },
  {
    name: "Karachi Port Trust (KPT)",
    shortName: "KPT",
    wordmark: "Karachi Port",
    sub: "Trust",
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/kpt.png", width: 300, height: 85 },
    website: "https://www.kpt.gov.pk"
  },
  {
    name: "Frontier Works Organization (FWO)",
    shortName: "FWO",
    wordmark: "Frontier Works",
    sub: "Organization",
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/fwo.png", width: 300, height: 300 },
    website: "https://www.fwo.com.pk"
  },
  {
    name: "DHA Karachi",
    shortName: "DHA",
    wordmark: "DHA",
    sub: "Karachi",
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/dha-karachi.png", width: 300, height: 300 },
    website: "https://www.dhakarachi.org"
  },

  // Developers & Housing
  { name: "Bahria Town Karachi", shortName: "BTK", wordmark: "Bahria Town", sub: "Karachi", group: "Developers & Housing" },
  {
    name: "Sindh Government Employees Co-operative Housing Society Ltd",
    shortName: "SGE", wordmark: "Sindh Govt. Employees", sub: "Co-operative Housing Society",
    group: "Developers & Housing"
  },

  // Contractors & Consultants
  { name: "Maqbool Associates", shortName: "MA", wordmark: "Maqbool", sub: "Associates", group: "Contractors & Consultants" },
  { name: "Indusmen Corporation", shortName: "IC", wordmark: "Indusmen", sub: "Corporation", group: "Contractors & Consultants" },
  { name: "Civil Consultants", shortName: "CC", wordmark: "Civil", sub: "Consultants", group: "Contractors & Consultants" },
  { name: "A&D Associates", shortName: "A&D", wordmark: "A&D", sub: "Associates", group: "Contractors & Consultants" },
  { name: "R.M. Gulistan Engineers & Contractors", shortName: "RMG", wordmark: "R.M. Gulistan", sub: "Engineers & Contractors", group: "Contractors & Consultants" },
  { name: "Rehmani Group of Companies", shortName: "RG", wordmark: "Rehmani", sub: "Group of Companies", group: "Contractors & Consultants" },
  { name: "Burki Constructions", shortName: "BC", wordmark: "Burki", sub: "Constructions", group: "Contractors & Consultants" },
  { name: "Heryana Construction", shortName: "HC", wordmark: "Heryana", sub: "Construction", group: "Contractors & Consultants" },
  { name: "Co-operative Engineers Ltd", shortName: "CEL", wordmark: "Co-operative", sub: "Engineers Ltd", group: "Contractors & Consultants" },
  { name: "Sultan Brothers Ltd", shortName: "SB", wordmark: "Sultan Brothers", sub: "Limited", group: "Contractors & Consultants" },

  // Industry
  { name: "Al-Asif Sugar Mills Ltd", shortName: "ASM", wordmark: "Al-Asif", sub: "Sugar Mills Ltd", group: "Industry" },
  { name: "Irfan Ltd", shortName: "IL", wordmark: "Irfan", sub: "Limited", group: "Industry" }
];
