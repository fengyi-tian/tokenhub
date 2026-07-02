import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/mock-data";

// GET /api/products —— 返回商品列表（含实时库存）
export async function GET() {
  return NextResponse.json({
    products: PRODUCTS,
    total: PRODUCTS.length,
  });
}
