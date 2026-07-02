"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/lib/cart-context";
import { formatUSD, formatCompact } from "@/lib/utils";

type PayMethod = "card" | "alipay";

interface FieldErrors {
  email?: string;
  cardNumber?: string;
  expiry?: string;
  cvc?: string;
  cardName?: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clear } = useCart();

  const [email, setEmail] = useState("");
  const [method, setMethod] = useState<PayMethod>("card");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardName, setCardName] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  // 空购物车引导
  if (items.length === 0 && !submitting) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="text-7xl">🧾</div>
        <h1 className="mt-6 text-3xl font-extrabold">购物车是空的</h1>
        <p className="mt-3 text-slate-600">请先添加商品再来结算</p>
        <Link
          href="/products"
          className="btn-gradient mt-8 inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-base font-bold"
        >
          去选购 <span>→</span>
        </Link>
      </div>
    );
  }

  // 卡号格式化：每 4 位一组
  const formatCardNumber = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  // 有效期格式：MM/YY
  const formatExpiry = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  const validate = (): boolean => {
    const e: FieldErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "请输入有效邮箱";
    if (method === "card") {
      const digits = cardNumber.replace(/\s/g, "");
      if (digits.length < 16) e.cardNumber = "卡号需 16 位数字";
      else if (!/^\d{16}$/.test(digits)) e.cardNumber = "卡号只能包含数字";
      if (!/^\d{2}\/\d{2}$/.test(expiry)) e.expiry = "格式 MM/YY";
      else {
        const [mm, yy] = expiry.split("/").map(Number);
        if (mm < 1 || mm > 12) e.expiry = "月份 01-12";
        else if (yy < 26) e.expiry = "卡片已过期";
      }
      if (!/^\d{3,4}$/.test(cvc)) e.cvc = "3-4 位数字";
      if (cardName.trim().length < 2) e.cardName = "请输入持卡人姓名";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    setServerError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          paymentMethod: method,
          items: items.map((i) => ({
            productId: i.product.id,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "下单失败，请重试");
        setSubmitting(false);
        return;
      }
      clear();
      router.push(`/success?id=${data.order.id}`);
    } catch {
      setServerError("网络错误，请重试");
      setSubmitting(false);
    }
  };

  const inputCls = (err?: string) =>
    `w-full rounded-xl border bg-white/80 px-4 py-3 text-sm outline-none transition-colors focus:border-purple-400 focus:ring-2 focus:ring-purple-200 ${
      err ? "border-rose-400" : "border-slate-200"
    }`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          结算 <span className="text-gradient">中心</span>
        </h1>
        <p className="mt-2 text-slate-600">完成支付后，额度将即时到账</p>
      </motion.div>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        {/* 左：表单 */}
        <div className="space-y-6">
          {/* 联系方式 */}
          <section className="rounded-3xl glass p-6 shadow-card">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-purple-100 text-sm text-purple-600">
                1
              </span>
              联系方式
            </h2>
            <div className="mt-4">
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                邮箱地址
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputCls(errors.email)}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
              )}
              <p className="mt-1.5 text-xs text-slate-400">
                订单凭证与额度充值码将发送到此邮箱
              </p>
            </div>
          </section>

          {/* 支付方式 */}
          <section className="rounded-3xl glass p-6 shadow-card">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-purple-100 text-sm text-purple-600">
                2
              </span>
              支付方式
            </h2>

            {/* 方式选择 */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { key: "card" as PayMethod, label: "银行卡", icon: "💳" },
                { key: "alipay" as PayMethod, label: "支付宝", icon: "🅰️" },
              ].map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setMethod(m.key)}
                  className={`flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3 text-sm font-semibold transition-all ${
                    method === m.key
                      ? "border-purple-500 bg-purple-50 text-purple-700 shadow-glow"
                      : "border-slate-200 bg-white/60 text-slate-600 hover:border-purple-200"
                  }`}
                >
                  <span className="text-xl">{m.icon}</span>
                  {m.label}
                </button>
              ))}
            </div>

            {/* 银行卡表单 */}
            <AnimatePresence mode="wait">
              {method === "card" ? (
                <motion.div
                  key="card"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 space-y-4 overflow-hidden"
                >
                  {/* 卡片预览 */}
                  <div className="relative h-44 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-5 text-white shadow-glow">
                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-fuchsia-500/30 blur-2xl" />
                    <div className="relative flex h-full flex-col justify-between">
                      <div className="flex items-start justify-between">
                        <div className="h-8 w-11 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-500" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-purple-200">
                          TokenHub · 模拟卡
                        </span>
                      </div>
                      <div className="font-mono text-lg tracking-widest">
                        {cardNumber || "•••• •••• •••• ••••"}
                      </div>
                      <div className="flex items-end justify-between text-xs">
                        <div>
                          <div className="text-[9px] uppercase text-purple-300">持卡人</div>
                          <div className="font-medium uppercase">
                            {cardName || "YOUR NAME"}
                          </div>
                        </div>
                        <div>
                          <div className="text-[9px] uppercase text-purple-300">有效期</div>
                          <div className="font-medium">{expiry || "MM/YY"}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      卡号
                    </label>
                    <input
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="4242 4242 4242 4242"
                      inputMode="numeric"
                      className={inputCls(errors.cardNumber)}
                    />
                    {errors.cardNumber && (
                      <p className="mt-1 text-xs text-rose-500">{errors.cardNumber}</p>
                    )}
                    <p className="mt-1.5 text-xs text-slate-400">
                      💡 演示用，可填任意 16 位数字（推荐 4242…）
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        有效期
                      </label>
                      <input
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        placeholder="MM/YY"
                        inputMode="numeric"
                        className={inputCls(errors.expiry)}
                      />
                      {errors.expiry && (
                        <p className="mt-1 text-xs text-rose-500">{errors.expiry}</p>
                      )}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        CVC
                      </label>
                      <input
                        value={cvc}
                        onChange={(e) =>
                          setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))
                        }
                        placeholder="123"
                        inputMode="numeric"
                        className={inputCls(errors.cvc)}
                      />
                      {errors.cvc && (
                        <p className="mt-1 text-xs text-rose-500">{errors.cvc}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      持卡人姓名
                    </label>
                    <input
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="ZHANG SAN"
                      className={inputCls(errors.cardName)}
                    />
                    {errors.cardName && (
                      <p className="mt-1 text-xs text-rose-500">{errors.cardName}</p>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="alipay"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 overflow-hidden"
                >
                  <div className="flex flex-col items-center rounded-2xl bg-blue-50 px-6 py-8 text-center">
                    <div className="text-5xl">🅰️</div>
                    <p className="mt-3 text-sm font-medium text-blue-700">
                      点击下方「确认支付」将模拟跳转支付宝完成付款
                    </p>
                    <p className="mt-1 text-xs text-blue-400">
                      （演示环境，不会发生真实交易）
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>

        {/* 右：订单摘要 */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-3xl glass p-6 shadow-card">
            <h2 className="text-lg font-bold">订单摘要</h2>

            <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${product.gradient} text-lg`}
                  >
                    {product.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{product.name}</div>
                    <div className="text-xs text-slate-500">
                      {formatCompact(product.credits)} {product.unit} × {quantity}
                    </div>
                  </div>
                  <div className="text-sm font-bold">
                    {formatUSD(product.salePrice * quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>商品小计</span>
                <span>{formatUSD(subtotal.original)}</span>
              </div>
              {subtotal.saved > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>折扣节省</span>
                  <span>−{formatUSD(subtotal.saved)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>模拟运费</span>
                <span className="text-emerald-600">免费</span>
              </div>
              <div className="border-t border-slate-200 pt-2">
                <div className="flex items-end justify-between">
                  <span className="font-semibold">应付</span>
                  <span className="text-3xl font-extrabold text-gradient">
                    {formatUSD(subtotal.sale)}
                  </span>
                </div>
              </div>
            </div>

            {serverError && (
              <div className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">
                ⚠️ {serverError}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-gradient mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-bold disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  支付处理中…
                </>
              ) : (
                <>🔒 确认支付 {formatUSD(subtotal.sale)}</>
              )}
            </button>
            <p className="mt-3 text-center text-xs text-slate-400">
              本站为演示项目，支付为模拟流程
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
