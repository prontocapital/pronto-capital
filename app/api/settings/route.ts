import { NextResponse } from "next/server";
import { getLoanSettings } from "@/lib/loan-settings";

export async function GET() {
  const settings = await getLoanSettings();
  return NextResponse.json(settings);
}
