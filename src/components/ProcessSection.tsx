"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "Step 1",
    title: "現状業務の整理",
    description: "実際の業務フロー、使用ツール、担当者、工数、費用、課題を整理します。",
  },
  {
    step: "Step 2",
    title: "AI化領域の特定",
    description: "削減インパクト、売上インパクト、実装難易度をもとに優先順位を決めます。",
  },
  {
    step: "Step 3",
    title: "初期AIシステム構築",
    description: "実際の業務データや資料をもとに、現場で使えるAI機能を素早く構築します。",
  },
  {
    step: "Step 4",
    title: "現場導入・改善",
    description: "現場で使いながら、精度・UX・業務フローを改善します。",
  },
  {
    step: "Step 5",
    title: "売上向上施策へ展開",
    description: "営業支援、マーケティング自動化、提案書生成、顧客分析などに拡張します。",
  },
  {
    step: "Step 6",
    title: "内製化・AIネイティブ化",
    description: "社内でAIツールを改善・追加できる状態を作り、AI前提の組織へ変革します。",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="border-t border-[#2a2a2a] bg-[#080808] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-[#60a5fa] uppercase">
            Process
          </span>
          <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            まずは削減。
            <br />
            次に売上向上。
            <br />
            最後に内製化。
          </h2>
        </motion.div>

        <div className="mt-16 space-y-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-6"
            >
              <div className="flex shrink-0 flex-col items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#60a5fa] text-sm font-bold text-[#080808]">
                  {i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className="mt-2 h-full w-px bg-[#2a2a2a]" />
                )}
              </div>
              <div className="pb-8">
                <span className="text-xs font-semibold tracking-wider text-[#60a5fa] uppercase">
                  {step.step}
                </span>
                <h3 className="mt-1 text-lg font-bold text-[#f5f5f5]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a3a3a3]">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
