"use client";

import { motion } from "framer-motion";

const benefits = [
  "社内でAI活用の型が残る",
  "業務改善を継続できる",
  "小さなAIツールを自社で作れるようになる",
  "外注依存を減らせる",
  "SaaSをただ買うだけでなく、自社に合う形で組み合わせられる",
  "採用すべき人材像が明確になる",
  "AI前提の組織体制へ移行できる",
];

export default function InternalizationSection() {
  return (
    <section className="border-t border-[#2a2a2a] bg-[#080808] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-[#60a5fa] uppercase">
            Internalization
          </span>
          <h2 className="mb-8 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            AIツールを買うだけの会社から、
            <br />
            <span className="text-[#60a5fa]">自社で作れる会社へ。</span>
          </h2>
          <div className="mb-12 space-y-6 text-lg leading-relaxed text-[#a3a3a3]">
            <p>
              今後、企業にとって重要になるのは、
              AIツールをどれだけ知っているかではありません。
            </p>
            <p>
              自社の業務に合わせて、
              AIを使い、組み合わせ、必要な仕組みを自社で作れるかです。
            </p>
            <p>
              AI経営基盤では、最初は私たちが設計・実装をリードします。
              しかし、最終的には貴社内にAI活用・AI開発の知見が残る状態を目指します。
            </p>
            <p>
              そのため、単にシステムを納品するだけではなく、
              社内メンバーが改善・運用・追加開発できるような構成で構築します。
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-xl border border-[#2a2a2a] bg-[#171717] p-8"
          >
            <h3 className="mb-6 text-lg font-bold text-[#f5f5f5]">内製化で実現すること</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {benefits.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#60a5fa]/10 text-xs text-[#60a5fa]">
                    ✓
                  </span>
                  <span className="text-sm text-[#a3a3a3]">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
