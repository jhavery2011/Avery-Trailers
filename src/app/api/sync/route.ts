import {
  getShedSuiteBuildingComponents,
  getShedSuiteBuildingModels,
  getShedSuiteBuildingModelVariations,
  getShedSuiteDealers,
} from "@/lib/shedsuite/shedsuite";
import { syncSheds } from "@/lib/sync/syncSheds";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    // Check for API key in query params
    const key = req.nextUrl.searchParams.get("apiKey");
    if (key !== process.env.SYNC_SHEDS_API_KEY) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // --- 1️⃣ Sync sheds (flushes cache for sheds + building models internally)
    const results = await syncSheds();

    // --- 2️⃣ Force cache refresh for other ShedSuite data
    await Promise.all([
      getShedSuiteDealers(true),
      getShedSuiteBuildingModels(true),
      getShedSuiteBuildingComponents(true),
      getShedSuiteBuildingModelVariations(true),
    ]);

    return NextResponse.json({
      success: true,
      message: "Sheds synced successfully and Shedsuite cache flushed",
      results,
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 }
    );
  }
}
