"use client";

import { motion } from "framer-motion";

export default function WhatIsSection() {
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
            What is AI経営基盤
          </span>
          <h2 className="mb-8 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            企業をAIネイティブな経営体制へ変える、
            <br />
            実装型AI業務OS。
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-[#a3a3a3]">
            <p>
              AI経営基盤は、貴社の業務・営業・マーケティング・管理部門に合わせて構築する、
              売上利益を上げるためのAI業務OSです。
            </p>
            <p>
              既存の業務フロー、社内データ、ドキュメント、営業資料、顧客情報、SaaS、スプレッドシート、メール、議事録などをもとに、
              貴社専用のAIシステムを構築します。
            </p>
            <p>
              単なるツール導入ではなく、
              業務のやり方そのものをAI前提に作り替えます。
            </p>
            <p className="rounded-xl border border-[#2a2a2a] bg-[#171717] p-6 text-[#f5f5f5] font-semibold sm:p-8">
              最終的には、外部ツールを使うだけではなく、
              自社でAIを活用し、自社に合ったAIツールを作り、改善できる状態を目指します。
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
