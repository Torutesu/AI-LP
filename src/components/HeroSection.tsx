"use client";

import { motion } from "framer-motion";

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(96,165,250,0.08)_0%,_transparent_70%)]" />
      <div className="relative mx-auto max-w-5xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm font-medium tracking-widest text-[#60a5fa] uppercase"
        >
          AI経営基盤
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 text-4xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          AIは手段。
          <br />
          目的は、
          <span className="text-[#60a5fa]">儲かる会社</span>
          を作ること。
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-[#a3a3a3] sm:text-xl"
        >
          研修や講座ではなく、貴社の実際の業務・営業・マーケティングに入り込み、
          工数削減、SaaS代替、外注費削減、売上向上に直結するAI経営基盤を構築します。
          <br />
          <br />
          最終的には、AIを外注する会社ではなく、
          自社でAIを活用し、作り、改善できる
          <span className="text-[#f5f5f5]">AIネイティブな会社</span>
          へ変革します。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            onClick={() => scrollTo("contact")}
            className="rounded-lg bg-[#60a5fa] px-8 py-4 text-base font-semibold text-[#080808] transition-all hover:bg-[#3b82f6] hover:shadow-lg hover:shadow-[#60a5fa]/25"
          >
            無料相談する
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="rounded-lg border border-[#2a2a2a] px-8 py-4 text-base font-medium text-[#a3a3a3] transition-all hover:border-[#60a5fa] hover:text-[#f5f5f5]"
          >
            自社のAI化余地を診断する
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-sm text-[#525252]"
        >
          Scroll
        </motion.p>
      </div>
    </section>
  );
}
