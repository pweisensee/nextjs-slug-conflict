import { NextResponse } from "next/server";

// Route: DELETE /api/items/[parent_item_id]/purge
// BUG: uses a DIFFERENT slug name (parent_item_id) at the same path level as [item_id].
// `next build` exits 0. `next start` crashes immediately with:
//   Error: You cannot use different slug names for the same dynamic path
//   ('item_id' !== 'parent_item_id').
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ parent_item_id: string }> }
) {
  const { parent_item_id } = await params;
  return NextResponse.json({ parent_item_id });
}
