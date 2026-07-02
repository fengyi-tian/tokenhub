import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-white/40 bg-white/50 backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-500/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          {/* 品牌 */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-fuchsia-500 to-cyan-500">
                🪙
              </span>
              <span className="text-lg font-extrabold">
                <span className="text-gradient">Token</span>Hub
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              一站式 AI Token 零售平台。聚合 GPT-4o、Claude、Gemini、Midjourney 等顶级模型额度，
              即买即用，为创作者与开发者加速。
            </p>
            <div className="mt-4 flex gap-2 text-xl">
              <span>🐦</span>
              <span>💬</span>
              <span>🐙</span>
              <span>📧</span>
            </div>
          </div>

          {/* 产品 */}
          <div>
            <h4 className="text-sm font-bold text-slate-900">产品</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link href="/products" className="hover:text-purple-600">全部套餐</Link></li>
              <li><Link href="/products?provider=OpenAI" className="hover:text-purple-600">OpenAI 额度</Link></li>
              <li><Link href="/products?provider=Anthropic" className="hover:text-purple-600">Claude 额度</Link></li>
              <li><Link href="/products?provider=Midjourney" className="hover:text-purple-600">绘图额度</Link></li>
            </ul>
          </div>

          {/* 支持 */}
          <div>
            <h4 className="text-sm font-bold text-slate-900">支持</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><Link href="/orders" className="hover:text-purple-600">订单查询</Link></li>
              <li><span className="cursor-pointer hover:text-purple-600">常见问题</span></li>
              <li><span className="cursor-pointer hover:text-purple-600">使用条款</span></li>
              <li><span className="cursor-pointer hover:text-purple-600">隐私政策</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} TokenHub. 本站为演示项目，支付为模拟流程。</p>
          <p className="flex items-center gap-1">
            Made with <span className="text-pink-500">♥</span> for AI creators
          </p>
        </div>
      </div>
    </footer>
  );
}
