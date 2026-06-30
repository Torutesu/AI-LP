"use client";

import { motion } from "framer-motion";

export default function ProblemSection() {
  return (
    <section id="problem" className="border-t border-[#2a2a2a] bg-[#111111] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-[#60a5fa] uppercase">
            Problem
          </span>
          <h2 className="mb-8 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            AI研修を受けても、
            <br />
            会社の利益はほとんど変わらない。
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-[#a3a3a3]">
            <p>
              多くの企業がAI研修や講座を導入しています。
              しかし、研修を受けただけで売上が上がるわけではありません。
              講座を受けただけで、工数が劇的に減るわけでもありません。
            </p>
            <p>
              本当に重要なのは、AIの使い方を知ることではなく、
              自社の商売・業務・営業・マーケティングに合わせてAIを組み込み、
              継続的に改善できる状態を作ることです。
            </p>
            <p>
              AIモデルやアプリケーションは日々進化しています。
              1ヶ月前のやり方が、すでに古くなることもあります。
            </p>
            <p className="font-semibold text-[#f5f5f5]">
              だからこそ、単発の研修ではなく、
              実際の業務に入り込み、改善し、作り、運用し続けるAI経営基盤が必要です。
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
