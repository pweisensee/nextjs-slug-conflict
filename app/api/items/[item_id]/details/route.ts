import { NextResponse } from "next/server";

// Route: GET /api/items/[item_id]/details
// Uses slug name: item_id
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ item_id: string }> }
) {
  const { item_id } = await params;
  return NextResponse.json({ item_id });
}
