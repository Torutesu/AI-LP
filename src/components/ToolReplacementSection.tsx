"use client";

import { motion } from "framer-motion";

const tools = [
  "議事録ツール",
  "社内検索ツール",
  "FAQツール",
  "チャットボット",
  "営業支援ツール",
  "レポート作成ツール",
  "コンテンツ生成ツール",
  "問い合わせ対応ツール",
  "タスク管理ツール",
  "ナレッジ管理ツール",
  "データ集計・分析ツール",
];

export default function ToolReplacementSection() {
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
            Tool Replacement
          </span>
          <h2 className="mb-8 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            増え続けるSaaS費を、
            <br />
            AIで見直す。
          </h2>
          <div className="mb-12 space-y-6 text-lg leading-relaxed text-[#a3a3a3]">
            <p>
              多くの企業では、部門ごとにSaaSが増え続けています。
            </p>
            <p>
              営業管理、問い合わせ対応、議事録、資料作成、データ分析、社内検索、タスク管理、ナレッジ管理。
              それぞれの用途にツールを導入した結果、月額費用が膨らみ、データも分断され、現場の運用も複雑になっています。
            </p>
            <p>
              AI経営基盤では、既存SaaSや外注業務を棚卸しし、
              AIで代替できるもの、統合できるもの、残すべきものを整理します。
            </p>
            <p className="rounded-xl border border-[#2a2a2a] bg-[#171717] p-6 text-[#f5f5f5] font-semibold sm:p-8">
              すべてを自社開発する必要はありません。
              重要なのは、買うべきもの、作るべきもの、組み合わせるべきものを正しく判断することです。
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-6 text-lg font-bold text-[#f5f5f5]">代替対象例</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool) => (
                <div
                  key={tool}
                  className="rounded-lg border border-[#2a2a2a] bg-[#171717] px-4 py-3 text-sm text-[#a3a3a3]"
                >
                  {tool}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
