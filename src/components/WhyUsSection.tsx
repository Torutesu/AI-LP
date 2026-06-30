"use client";

import { motion } from "framer-motion";

const reasons = [
  {
    title: "AIを前提とした開発体制",
    description:
      "設計、実装、検証、改善の多くをAIで高速化しています。",
  },
  {
    title: "既存モジュールの活用",
    description:
      "資料生成、RAG、検索、議事録、営業支援、コンテンツ生成など、既存の部品を組み合わせて構築できます。",
  },
  {
    title: "グローバルOSSの活用",
    description:
      "世界中で開発されている最新OSSを活用し、開発コストを抑えます。",
  },
  {
    title: "最新AIアプリケーションの継続キャッチアップ",
    description:
      "日々進化するAIツール、モデル、エージェント、ワークフローを取り込み続けます。",
  },
  {
    title: "事業理解から入る",
    description:
      "単なる開発ではなく、貴社の商売と利益構造を理解したうえで設計します。",
  },
  {
    title: "内製化を前提に作る",
    description:
      "納品して終わりではなく、貴社内にAI活用・AI開発の知見が残る構成を目指します。",
  },
];

export default function WhyUsSection() {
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
            Why Us
          </span>
          <h2 className="mb-8 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            なぜ、この価格とスピードで
            <br />
            提供できるのか
          </h2>
          <p className="mb-16 text-lg leading-relaxed text-[#a3a3a3]">
            AI経営基盤は、従来型の重い受託開発ではありません。
            私たちは、既存に開発しているAIモジュール群、グローバル最先端のOSS、
            最新AIアプリケーションレイヤーの知見、AIを前提とした開発体制を活用します。
            そのため、従来のSIerよりも速く、柔軟に、低コストで実装できます。
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-xl border border-[#2a2a2a] bg-[#171717] p-6"
            >
              <span className="mb-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#60a5fa]/10 text-xs font-bold text-[#60a5fa]">
                {i + 1}
              </span>
              <h3 className="mb-2 font-bold text-[#f5f5f5]">{reason.title}</h3>
              <p className="text-sm leading-relaxed text-[#a3a3a3]">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
