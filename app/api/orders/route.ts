import { NextRequest, NextResponse } from "next/server";
import { PRODUCTS, stockStore, orderStore } from "@/lib/mock-data";
import { Order, OrderItem } from "@/lib/types";
import { genOrderId } from "@/lib/utils";

interface CreateOrderBody {
  email: string;
  paymentMethod: "card" | "alipay";
  items: { productId: string; quantity: number }[];
}

// POST /api/orders —— 创建订单（模拟支付，扣减库存）
export async function POST(req: NextRequest) {
  let body: CreateOrderBody;
  try {
    body = (await req.json()) as CreateOrderBody;
  } catch {
    return NextResponse.json({ error: "请求体格式错误" }, { status: 400 });
  }

  // 基本校验
  if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    return NextResponse.json({ error: "邮箱格式不正确" }, { status: 400 });
  }
  if (!body.items || body.items.length === 0) {
    return NextResponse.json({ error: "购物车为空" }, { status: 400 });
  }
  if (body.paymentMethod !== "card" && body.paymentMethod !== "alipay") {
    return NextResponse.json({ error: "支付方式无效" }, { status: 400 });
  }

  // 校验商品与库存
  const orderItems: OrderItem[] = [];
  let subtotal = 0;

  for (const line of body.items) {
    const product = PRODUCTS.find((p) => p.id === line.productId);
    if (!product) {
      return NextResponse.json(
        { error: `商品 ${line.productId} 不存在` },
        { status: 400 }
      );
    }
    if (line.quantity < 1) {
      return NextResponse.json(
        { error: `商品 ${product.name} 数量无效` },
        { status: 400 }
      );
    }
    const inStock = stockStore[product.id] ?? 0;
    if (inStock < line.quantity) {
      return NextResponse.json(
        { error: `商品 ${product.name} 库存不足（剩余 ${inStock}）` },
        { status: 409 }
      );
    }
    orderItems.push({
      productId: product.id,
      name: product.name,
      provider: product.provider,
      credits: product.credits,
      unit: product.unit,
      unitPrice: product.salePrice,
      quantity: line.quantity,
    });
    subtotal += product.salePrice * line.quantity;
  }

  // 扣减库存
  for (const line of body.items) {
    stockStore[line.productId] -= line.quantity;
  }

  // 模拟支付：95% 成功，5% 失败（演示用）
  const paid = Math.random() > 0.05;
  const order: Order = {
    id: genOrderId(),
    email: body.email,
    items: orderItems,
    subtotal,
    total: subtotal, // 模拟免运费、无税
    paymentMethod: body.paymentMethod,
    status: paid ? "paid" : "failed",
    createdAt: new Date().toISOString(),
  };

  orderStore[order.id] = order;

  // 模拟支付处理延迟
  await new Promise((r) => setTimeout(r, 800));

  if (!paid) {
    // 失败则回滚库存
    for (const line of body.items) {
      stockStore[line.productId] += line.quantity;
    }
    return NextResponse.json(
      { error: "模拟支付失败，请重试（本次未扣款）", orderId: order.id },
      { status: 402 }
    );
  }

  return NextResponse.json({ order }, { status: 201 });
}
