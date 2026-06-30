"use client";

import { motion } from "framer-motion";

export default function ComparisonSection() {
  return (
    <section className="border-t border-[#2a2a2a] bg-[#111111] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-[#60a5fa] uppercase">
            Comparison
          </span>
          <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            研修ではなく、実装。
            <br />
            知識ではなく、利益。
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid overflow-hidden rounded-xl border border-[#2a2a2a] md:grid-cols-2"
        >
          <div className="bg-[#171717] p-8">
            <h3 className="mb-6 text-lg font-bold text-[#a3a3a3]">一般的なAI研修</h3>
            <ul className="space-y-4">
              {[
                "AIの使い方を学ぶ",
                "汎用的なプロンプトを教える",
                "受講後は各自で活用",
                "現場定着しにくい",
                "業務フローは変わらない",
                "売上利益への影響が見えにくい",
                "内製化につながりにくい",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#737373]">
                  <span className="mt-0.5 text-[#525252]">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#1e293b]/50 p-8">
            <h3 className="mb-6 text-lg font-bold text-[#60a5fa]">AI経営基盤</h3>
            <ul className="space-y-4">
              {[
                "実際の業務に入り込む",
                "自社専用のAIシステムを作る",
                "現場で使える形にする",
                "継続的に改善する",
                "業務フローそのものを変える",
                "売上利益への影響を重視する",
                "最終的に自社で作れる状態を目指す",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#d4d4d4]">
                  <span className="mt-0.5 text-[#60a5fa]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
