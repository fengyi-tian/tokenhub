// 商品与订单的共享类型定义

export type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google"
  | "Midjourney"
  | "Stability";

export interface Product {
  id: string;
  name: string;
  provider: Provider;
  /** token 数量或积分点数 */
  credits: number;
  /** 信用单位标签，如 "tokens" / "images" */
  unit: string;
  /** 原价（美元） */
  price: number;
  /** 折扣价（美元），等于 price 时表示无折扣 */
  salePrice: number;
  /** 库存（份） */
  stock: number;
  /** 标签：热门 / 限量 / 新品 / 超值 */
  badge?: "热门" | "限量" | "新品" | "超值";
  /** 主题渐变色（用于卡片配色） */
  gradient: string;
  /** emoji 图标 */
  icon: string;
  /** 简短描述 */
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  provider: Provider;
  credits: number;
  unit: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  email: string;
  items: OrderItem[];
  subtotal: number;
  total: number;
  /** 模拟支付方式 */
  paymentMethod: "card" | "alipay";
  status: "paid" | "pending" | "failed";
  createdAt: string;
}
