import { Product, CartItem } from "./types";

/** 格式化美元价格 */
export function formatUSD(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

/** 紧凑数字：1000000 -> 1M */
export function formatCompact(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(n % 1_000 === 0 ? 0 : 1) + "K";
  return String(n);
}

/** 折扣百分比 */
export function discountPct(product: Product): number {
  if (product.price <= 0 || product.salePrice >= product.price) return 0;
  return Math.round((1 - product.salePrice / product.price) * 100);
}

/** 单位价格（每 1K token / 每张图） */
export function unitPriceLabel(product: Product): string {
  const per = product.unit === "images" ? 1 : 1000;
  const base = product.unit === "images" ? product.credits : product.credits / 1000;
  const p = product.salePrice / base;
  return `${formatUSD(p)} / ${product.unit === "images" ? "张" : "1K tokens"}`;
}

/** 计算购物车小计 */
export function cartSubtotal(items: CartItem[]): {
  original: number;
  sale: number;
  saved: number;
} {
  const original = items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );
  const sale = items.reduce(
    (sum, i) => sum + i.product.salePrice * i.quantity,
    0
  );
  return { original, sale, saved: original - sale };
}

/** 生成订单号 */
export function genOrderId(): string {
  const t = Date.now().toString(36).toUpperCase();
  const r = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `TKN-${t}-${r}`;
}
