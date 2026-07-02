import { NextRequest, NextResponse } from "next/server";
import { orderStore } from "@/lib/mock-data";

// GET /api/orders/[id] —— 查询订单详情
export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const order = orderStore[params.id];
  if (!order) {
    return NextResponse.json({ error: "订单不存在" }, { status: 404 });
  }
  return NextResponse.json({ order });
}
