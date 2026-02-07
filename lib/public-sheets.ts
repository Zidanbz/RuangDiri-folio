import type { About, Contact, Profile, Project, SiteData } from "./types";

const getSheetId = () => {
  return process.env.NEXT_PUBLIC_SHEETS_ID || process.env.GOOGLE_SHEETS_ID || "";
};

export const hasPublicSheetsConfig = () => {
  return Boolean(getSheetId());
};

const buildCsvUrl = (sheet: string) => {
  const id = getSheetId();
  if (!id) {
    throw new Error("ID Google Sheets belum diatur.");
  }
  return `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(
    sheet
  )}`;
};

const parseCsv = (text: string) => {
  const rows: string[][] = [];
  let row: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      row.push(current);
      current = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") {
        i += 1;
      }
      row.push(current);
      if (row.length > 1 || row[0] !== "") {
        rows.push(row);
      }
      row = [];
      current = "";
      continue;
    }

    current += char;
  }

  if (current.length || row.length) {
    row.push(current);
    rows.push(row);
  }

  return rows;
};

const rowToObject = <T extends Record<string, string>>(
  headers: string[],
  row?: string[]
) => {
  const result: Record<string, string> = {};
  headers.forEach((header, index) => {
    result[header] = row?.[index] ?? "";
  });
  return result as T;
};

const fetchSheet = async (sheet: string) => {
  const url = buildCsvUrl(sheet);
  const response = await fetch(url, { next: { revalidate: 60 } });
  if (!response.ok) {
    throw new Error(`Gagal membaca sheet ${sheet}.`);
  }
  const text = await response.text();
  const rows = parseCsv(text);
  const [headers, ...data] = rows;
  if (!headers) {
    return { headers: [], rows: [] as string[][] };
  }
  return { headers, rows: data };
};

export const getPublicSheetsData = async (): Promise<SiteData> => {
  const [profileSheet, aboutSheet, contactSheet, projectSheet] = await Promise.all([
    fetchSheet("profile"),
    fetchSheet("about"),
    fetchSheet("contact"),
    fetchSheet("projects")
  ]);

  const profile = rowToObject<Profile>(profileSheet.headers, profileSheet.rows[0]);
  const about = rowToObject<About>(aboutSheet.headers, aboutSheet.rows[0]);
  const contact = rowToObject<Contact>(contactSheet.headers, contactSheet.rows[0]);
  const projects = projectSheet.rows
    .map((row) => rowToObject<Project>(projectSheet.headers, row))
    .filter((project) => project.id);

  return { profile, about, projects, contact };
};
