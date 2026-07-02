"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/mock-data";
import { formatCompact } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";

const STATS = [
  { label: "支持模型", value: "5+", icon: "🧩" },
  { label: "活跃用户", value: "12K+", icon: "👥" },
  { label: "已售额度", value: "820M", icon: "⚡" },
  { label: "平均交付", value: "<2s", icon: "🚀" },
];

const FEATURES = [
  {
    icon: "⚡",
    title: "秒级到账",
    desc: "支付完成即自动充值，无需等待人工审核，额度实时可用。",
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    icon: "🔒",
    title: "安全加密",
    desc: "全站 HTTPS 加密，支付信息脱敏存储，订单链路可追溯。",
    gradient: "from-emerald-400 to-teal-500",
  },
  {
    icon: "🎯",
    title: "官方原价",
    desc: "对接官方 API 计费，透明定价无隐藏费用，越买越省。",
    gradient: "from-fuchsia-500 to-purple-500",
  },
  {
    icon: "🛟",
    title: "7×24 支持",
    desc: "专业团队全天候在线，售前售后问题第一时间响应。",
    gradient: "from-cyan-400 to-blue-500",
  },
];

const STEPS = [
  { n: "01", title: "选择套餐", desc: "浏览各大模型 token 套餐，按需挑选", icon: "🔍" },
  { n: "02", title: "加入购物车", desc: "组合多个套餐，一键结算", icon: "🛒" },
  { n: "03", title: "模拟支付", desc: "填写信息，模拟完成支付流程", icon: "💳" },
  { n: "04", title: "即时到账", desc: "获取订单号，额度即刻可用", icon: "✨" },
];

export default function HomePage() {
  const featured = PRODUCTS.filter((p) => p.badge === "热门" || p.badge === "超值").slice(0, 4);

  return (
    <>
      {/* ============ Hero ============ */}
      <section className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-medium text-purple-700"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-500" />
            </span>
            全新 GPT-4o 与 Claude 3.5 套餐上线 · 限时特价
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl"
          >
            一站式
            <br />
            <span className="shimmer-text">AI Token</span>
            <span className="text-slate-900"> 零售站</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600"
          >
            聚合 GPT-4o、Claude 3.5、Gemini、Midjourney 等顶级 AI 模型额度。
            <br className="hidden sm:block" />
            即买即用，为创作者与开发者加速。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/products"
              className="btn-gradient group inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-base font-bold shadow-glow"
            >
              立即选购
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="#how"
              className="inline-flex items-center gap-2 rounded-2xl glass px-7 py-3.5 text-base font-semibold text-slate-700 transition-transform hover:scale-105"
            >
              了解流程
            </Link>
          </motion.div>
        </div>

        {/* 浮动 token 装饰 */}
        <div className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
          {["🤖", "🧠", "🎨", "✨", "🖼️", "💬"].map((emoji, i) => (
            <motion.span
              key={i}
              className="absolute text-4xl opacity-60"
              style={{
                left: `${[8, 18, 82, 90, 12, 88][i]}%`,
                top: `${[20, 70, 25, 65, 45, 50][i]}%`,
              }}
              animate={{ y: [0, -20, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
            >
              {emoji}
            </motion.span>
          ))}
        </div>

        {/* 统计 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl glass p-4 text-center transition-transform hover:-translate-y-1"
            >
              <div className="text-2xl">{s.icon}</div>
              <div className="mt-1 text-2xl font-extrabold text-gradient">{s.value}</div>
              <div className="text-xs text-slate-500">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ============ 热门套餐 ============ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-fuchsia-500">
              🔥 Trending
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              热门 <span className="text-gradient">套餐</span>
            </h2>
            <p className="mt-2 text-slate-600">最受欢迎的 token 组合，限时特惠进行中</p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            查看全部 <span>→</span>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* ============ 流程 ============ */}
      <section id="how" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-cyan-500">
            How it works
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            四步 <span className="text-gradient-warm">即享额度</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative overflow-hidden rounded-3xl glass p-6"
            >
              <div className="absolute -right-4 -top-4 text-7xl font-black text-purple-100">
                {step.n}
              </div>
              <div className="relative">
                <div className="text-3xl">{step.icon}</div>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{step.desc}</p>
              </div>
              {i < STEPS.length - 1 && (
                <div className="absolute right-0 top-1/2 hidden h-px w-6 -translate-y-1/2 translate-x-full bg-gradient-to-r from-purple-300 to-transparent lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ 特性 ============ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-emerald-500">
            Why TokenHub
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            为什么选择 <span className="text-gradient">我们</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-6 shadow-card backdrop-blur-xl transition-transform hover:-translate-y-1.5"
            >
              <div
                className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${f.gradient} text-2xl shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-6`}
              >
                {f.icon}
              </div>
              <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-fuchsia-500 via-purple-600 to-indigo-600 px-8 py-16 text-center shadow-glow sm:px-16"
        >
          {/* 装饰圆 */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-cyan-300/20 blur-2xl" />
          </div>
          <div className="relative">
            <div className="text-5xl">🚀</div>
            <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">
              准备好加速你的 AI 创作了吗？
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-purple-100">
              现在下单立享限时折扣，{formatCompact(1000000)}+ tokens 套餐低至 5 折。
            </p>
            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-bold text-purple-700 shadow-xl transition-transform hover:scale-105"
            >
              开始选购 <span>→</span>
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
