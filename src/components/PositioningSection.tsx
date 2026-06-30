"use client";

import { motion } from "framer-motion";

export default function PositioningSection() {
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
            Positioning
          </span>
          <h2 className="mb-8 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            私たちは、AI研修会社ではありません。
            <br />
            <span className="text-[#60a5fa]">貴社専属のAI SIer</span>
            です。
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-[#a3a3a3]">
            <p>
              AI経営基盤は、AIの使い方を教えるだけのサービスではありません。
            </p>
            <p>
              貴社の実際の業務に入り込み、
              どこに無駄があるのか、
              どこをAIで置き換えられるのか、
              どこを自動化すれば売上利益に効くのかを整理します。
            </p>
            <p>
              そのうえで、実際に現場で使えるAIシステムを構築します。
            </p>
            <div className="rounded-xl border border-[#2a2a2a] bg-[#171717] p-6 sm:p-8">
              <p className="text-base font-medium text-[#f5f5f5]">
                戦略コンサルのように課題を整理し、
                <br />
                SIerのようにシステムを作り、
                <br />
                AIプロダクト企業のように最新技術を取り込み続ける。
              </p>
              <p className="mt-4 text-[#60a5fa] font-semibold">
                それが、AI経営基盤です。
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
