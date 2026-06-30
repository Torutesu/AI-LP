"use client";

import { motion } from "framer-motion";

const layers = [
  {
    layer: "Layer 1",
    title: "無駄な工数・人件費・外注費・SaaS費を削減する",
    description:
      "まずは、確実に費用対効果が見えやすい業務置換から始めます。現場の業務を分解し、繰り返し作業、属人的な作業、外注している作業、複数SaaSに分散している作業を特定します。そのうえで、AIで代替できるものから実装し、工数とコストを削減します。",
    color: "border-[#22d3ee] text-[#22d3ee]",
  },
  {
    layer: "Layer 2",
    title: "営業・マーケティングをAIで強化する",
    description:
      "コスト削減だけでは、企業は大きく伸びません。AI経営基盤では、営業・マーケティング活動にAIを組み込み、売上向上に直結する仕組みを作ります。商談準備、提案書、顧客分析、コンテンツ生成、フォローアップ、広告改善など、売上に関わる業務をAIで高速化・高度化します。",
    color: "border-[#60a5fa] text-[#60a5fa]",
  },
  {
    layer: "Layer 3",
    title: "AIを使う会社から、AIで動く会社へ",
    description:
      "最終的に目指すのは、AIツールを部分的に使う会社ではありません。自社の業務に合わせてAIを活用し、必要なツールを自社で作り、業務改善を継続できるAIネイティブな会社です。AI経営基盤は、単なるシステム導入ではなく、企業の働き方、採用計画、外注方針、SaaS利用、営業体制まで含めて、AI前提の経営体制へ変革するための基盤です。",
    color: "border-[#a78bfa] text-[#a78bfa]",
  },
];

export default function LayersSection() {
  return (
    <section className="border-t border-[#2a2a2a] bg-[#111111] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-[#60a5fa] uppercase">
            Layers
          </span>
          <h2 className="mb-16 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            AI経営基盤のレイヤー
          </h2>
        </motion.div>

        <div className="relative space-y-12">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.layer}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`rounded-xl border-l-4 ${layer.color} bg-[#171717] p-8`}
            >
              <span className={`mb-2 block text-xs font-semibold tracking-wider uppercase ${layer.color}`}>
                {layer.layer}
              </span>
              <h3 className="mb-4 text-xl font-bold text-[#f5f5f5] sm:text-2xl">{layer.title}</h3>
              <p className="leading-relaxed text-[#a3a3a3]">{layer.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
