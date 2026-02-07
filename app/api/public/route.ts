import { NextResponse } from "next/server";
import { getPublicData } from "@/lib/data";

export const revalidate = 60;

export async function GET() {
  const data = await getPublicData();
  return NextResponse.json(data);
}
