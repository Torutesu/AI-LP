"use client";

import { motion } from "framer-motion";

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function FinalCTASection() {
  return (
    <section className="border-t border-[#2a2a2a] bg-[#080808] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-[#60a5fa] uppercase">
            Get Started
          </span>
          <h2 className="mb-8 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl md:text-5xl">
            AIを導入するだけで終わらせない。
            <br />
            売上利益が上がるところまで、一緒にやる。
          </h2>
          <div className="mb-12 space-y-4 text-lg leading-relaxed text-[#a3a3a3]">
            <p>
              AI研修で終わるのではなく、
              貴社の現場に入り、業務を変え、システムを作り、改善し続ける。
            </p>
            <p>
              AIを外から買うだけではなく、
              自社でAIを使い、作り、改善できる会社へ変革する。
            </p>
            <p className="text-xl font-bold text-[#f5f5f5]">
              絶対に元を取ってもらう。
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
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
              AI化できる業務を診断する
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
