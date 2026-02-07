import { cache } from "react";
import { sampleData } from "./sample-data";
import { getPublicSheetsData, hasPublicSheetsConfig } from "./public-sheets";

export const getPublicData = cache(async () => {
  // Fallback ke sample data agar tampilan tetap hidup saat Sheets belum dikonfigurasi.
  if (!hasPublicSheetsConfig()) {
    return sampleData;
  }

  try {
    return await getPublicSheetsData();
  } catch (error) {
    console.error("Gagal membaca spreadsheet, memakai sample data.");
    return sampleData;
  }
});
