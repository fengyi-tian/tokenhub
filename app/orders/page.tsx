"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Order } from "@/lib/types";
import { formatUSD } from "@/lib/utils";

export default function OrdersPage() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!orderId.trim()) return;
    setLoading(true);
    setError("");
    setOrder(null);
    setSearched(true);
    try {
      const res = await fetch(`/api/orders/${orderId.trim()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "订单不存在");
      setOrder(data.order);
    } catch (e) {
      setError(e instanceof Error ? e.message : "查询失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 text-3xl shadow-glow">
          🔍
        </div>
        <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">
          订单 <span className="text-gradient">查询</span>
        </h1>
        <p className="mt-3 text-slate-600">输入订单号，查看订单状态与详情</p>
      </motion.div>

      {/* 搜索框 */}
      <form onSubmit={handleSearch} className="mt-8 flex gap-2">
        <input
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="例如 TKN-XXXXXX-XXXX"
          className="flex-1 rounded-2xl border border-slate-200 bg-white/80 px-5 py-3.5 text-sm outline-none transition-colors focus:border-purple-400 focus:ring-2 focus:ring-purple-200"
        />
        <button
          type="submit"
          disabled={loading}
          className="btn-gradient rounded-2xl px-7 py-3.5 text-sm font-bold disabled:opacity-70"
        >
          {loading ? "查询中…" : "查询"}
        </button>
      </form>

      {/* 结果 */}
      <div className="mt-6">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-rose-50 px-5 py-4 text-center text-sm font-medium text-rose-600"
          >
            ⚠️ {error}
          </motion.div>
        )}

        {order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="overflow-hidden rounded-3xl glass p-6 shadow-card"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-400">订单号</div>
                <div className="font-mono text-lg font-bold">{order.id}</div>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  order.status === "paid"
                    ? "bg-emerald-100 text-emerald-700"
                    : order.status === "pending"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-rose-100 text-rose-700"
                }`}
              >
                ● {order.status === "paid" ? "已支付" : order.status === "pending" ? "处理中" : "失败"}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 text-sm">
              <div>
                <div className="text-xs text-slate-400">邮箱</div>
                <div className="font-medium text-slate-700">{order.email}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">下单时间</div>
                <div className="font-medium text-slate-700">
                  {new Date(order.createdAt).toLocaleString("zh-CN")}
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-200 pt-4">
              {order.items.map((item) => (
                <div key={item.productId} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                      {item.provider}
                    </span>
                    <span className="font-medium">{item.name}</span>
                    <span className="text-slate-400">× {item.quantity}</span>
                  </div>
                  <span className="font-bold">
                    {formatUSD(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-end justify-between border-t border-slate-200 pt-4">
              <span className="font-semibold">实付金额</span>
              <span className="text-2xl font-extrabold text-gradient">
                {formatUSD(order.total)}
              </span>
            </div>
          </motion.div>
        )}

        {searched && !order && !error && !loading && (
          <div className="rounded-2xl bg-slate-50 px-5 py-8 text-center text-slate-500">
            未找到该订单
          </div>
        )}

        {/* 提示 */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-fuchsia-50 to-cyan-50 px-5 py-4 text-sm text-slate-600">
          💡 提示：订单数据存储在服务器内存中，重启服务后会清空。本站为演示项目。
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-semibold text-purple-600 hover:text-purple-700"
          >
            ← 返回选购
          </Link>
        </div>
      </div>
    </div>
  );
}
