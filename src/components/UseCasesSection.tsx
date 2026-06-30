"use client";

import { motion } from "framer-motion";

const categories = [
  {
    title: "営業部門",
    items: [
      "商談前の企業リサーチを自動化",
      "顧客ごとの提案書を自動生成",
      "商談議事録から次回アクションを整理",
      "フォローメールを自動作成",
      "受注可能性の高い顧客をランキング化",
      "既存顧客のアップセル候補を抽出",
    ],
  },
  {
    title: "マーケティング部門",
    items: [
      "SEO記事・LP・広告文の作成",
      "SNS投稿案の大量生成",
      "顧客セグメントごとの訴求作成",
      "広告クリエイティブの改善",
      "問い合わせ内容からニーズ分析",
      "リード獲得施策の自動改善",
    ],
  },
  {
    title: "管理部門",
    items: [
      "請求書・契約書・見積書の確認",
      "社内資料の検索",
      "会議議事録の整理",
      "定型レポートの自動作成",
      "採用候補者の情報整理",
      "問い合わせ対応の自動化",
    ],
  },
  {
    title: "経営層",
    items: [
      "部門ごとの無駄な工数を可視化",
      "SaaS費・外注費の見直し",
      "採用計画の再設計",
      "売上向上施策の優先順位付け",
      "AI前提の事業運営体制を構築",
      "AIネイティブ企業への変革ロードマップ作成",
    ],
  },
];

export default function UseCasesSection() {
  return (
    <section className="border-t border-[#2a2a2a] bg-[#080808] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-[#60a5fa] uppercase">
            Use Cases
          </span>
          <h2 className="mb-16 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            活用例
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-xl border border-[#2a2a2a] bg-[#171717] p-8"
            >
              <h3 className="mb-6 text-lg font-bold text-[#f5f5f5]">{cat.title}</h3>
              <ul className="space-y-3">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#a3a3a3]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60a5fa]" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
