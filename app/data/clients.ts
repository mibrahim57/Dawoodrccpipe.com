/**
 * Clients shown in the "Our Clients" section.
 * logo: path under /public (official logos only, see public/images/clients/SOURCES.md).
 * Without a logo, an initials badge (from shortName) is shown.
 */
export type ClientGroup =
  | "Government & Public Bodies"
  | "Developers & Housing"
  | "Contractors & Consultants"
  | "Industry";

export interface Client {
  name: string;
  shortName: string;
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
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/kwsc.png", width: 273, height: 300 },
    website: "https://www.kwsc.gos.pk"
  },
  {
    name: "Karachi Development Authority (KDA)",
    shortName: "KDA",
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/kda.png", width: 72, height: 72 },
    website: "https://www.kda.gos.pk"
  },
  {
    name: "Karachi Metropolitan Corporation (KMC)",
    shortName: "KMC",
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/kmc.png", width: 295, height: 79 },
    website: "https://kmc.gos.pk"
  },
  {
    name: "Karachi Port Trust (KPT)",
    shortName: "KPT",
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/kpt.png", width: 300, height: 85 },
    website: "https://www.kpt.gov.pk"
  },
  {
    name: "Frontier Works Organization (FWO)",
    shortName: "FWO",
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/fwo.png", width: 300, height: 300 },
    website: "https://www.fwo.com.pk"
  },
  {
    name: "DHA Karachi",
    shortName: "DHA",
    group: "Government & Public Bodies",
    logo: { src: "/images/clients/dha-karachi.png", width: 300, height: 300 },
    website: "https://www.dhakarachi.org"
  },

  // Developers & Housing
  { name: "Bahria Town Karachi", shortName: "BTK", group: "Developers & Housing" },
  {
    name: "Sindh Government Employees Co-operative Housing Society Ltd",
    shortName: "SGE",
    group: "Developers & Housing"
  },

  // Contractors & Consultants
  { name: "Maqbool Associates", shortName: "MA", group: "Contractors & Consultants" },
  { name: "Indusmen Corporation", shortName: "IC", group: "Contractors & Consultants" },
  { name: "Civil Consultants", shortName: "CC", group: "Contractors & Consultants" },
  { name: "A&D Associates", shortName: "A&D", group: "Contractors & Consultants" },
  { name: "R.M. Gulistan Engineers & Contractors", shortName: "RMG", group: "Contractors & Consultants" },
  { name: "Rehmani Group of Companies", shortName: "RG", group: "Contractors & Consultants" },
  { name: "Burki Constructions", shortName: "BC", group: "Contractors & Consultants" },
  { name: "Heryana Construction", shortName: "HC", group: "Contractors & Consultants" },
  { name: "Co-operative Engineers Ltd", shortName: "CEL", group: "Contractors & Consultants" },
  { name: "Sultan Brothers Ltd", shortName: "SB", group: "Contractors & Consultants" },

  // Industry
  { name: "Al-Asif Sugar Mills Ltd", shortName: "ASM", group: "Industry" },
  { name: "Irfan Ltd", shortName: "IL", group: "Industry" }
];
