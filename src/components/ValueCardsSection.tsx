"use client";

import { motion } from "framer-motion";

const valueCards = [
  {
    tag: "Cost Down",
    title: "コストを下げる",
    items: [
      "資料作成",
      "議事録作成",
      "メール作成",
      "レポート作成",
      "データ入力",
      "社内検索",
      "契約書チェック",
      "問い合わせ対応",
      "外注作業の内製化",
      "既存SaaSの代替",
    ],
  },
  {
    tag: "Sales Up",
    title: "売上を上げる",
    items: [
      "リード獲得AI",
      "提案書自動生成",
      "営業資料作成",
      "顧客分析",
      "顧客ランキング付け",
      "商談前リサーチ",
      "フォローメール作成",
      "コンテンツ生成",
      "LP改善",
      "価格最適化",
      "マーケティング施策分析",
    ],
  },
  {
    tag: "Profit Up",
    title: "利益率を上げる",
    items: [
      "コスト削減と売上向上の両方が効くことで、利益率を改善します。",
      "単なる効率化ではなく、会社全体の利益構造をAI前提に作り替えます。",
    ],
  },
];

export default function ValueCardsSection() {
  return (
    <section id="value" className="border-t border-[#2a2a2a] bg-[#080808] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-[#60a5fa] uppercase">
            Value
          </span>
          <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            企業が儲かる構造を、AIで作り替える。
          </h2>
          <div className="mx-auto max-w-2xl rounded-xl border border-[#2a2a2a] bg-[#111111] p-6 text-xl font-bold text-[#60a5fa] sm:text-2xl">
            企業が儲かる = 売上UP × コストDOWN × 利益率UP
          </div>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {valueCards.map((card, i) => (
            <motion.div
              key={card.tag}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-xl border border-[#2a2a2a] bg-[#171717] p-8"
            >
              <span
                className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase ${
                  card.tag === "Cost Down"
                    ? "bg-[#22d3ee]/10 text-[#22d3ee]"
                    : card.tag === "Sales Up"
                      ? "bg-[#60a5fa]/10 text-[#60a5fa]"
                      : "bg-[#a78bfa]/10 text-[#a78bfa]"
                }`}
              >
                {card.tag}
              </span>
              <h3 className="mb-4 text-2xl font-bold text-[#f5f5f5]">{card.title}</h3>
              <ul className="space-y-2 text-sm text-[#a3a3a3]">
                {card.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#525252]" />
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
