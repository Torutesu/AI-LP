"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#2a2a2a] bg-[#080808]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <span className="text-lg font-bold tracking-tight text-[#f5f5f5]">
          AI経営基盤
        </span>

        <nav className="hidden items-center gap-8 text-sm text-[#a3a3a3] md:flex">
          <button onClick={() => scrollTo("problem")} className="hover:text-[#f5f5f5] transition-colors">
            課題
          </button>
          <button onClick={() => scrollTo("value")} className="hover:text-[#f5f5f5] transition-colors">
            提供価値
          </button>
          <button onClick={() => scrollTo("process")} className="hover:text-[#f5f5f5] transition-colors">
            導入ステップ
          </button>
          <button onClick={() => scrollTo("contact")} className="hover:text-[#f5f5f5] transition-colors">
            お問い合わせ
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="rounded-lg bg-[#60a5fa] px-5 py-2 text-sm font-medium text-[#080808] transition-colors hover:bg-[#3b82f6]"
          >
            無料相談
          </button>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="メニュー"
        >
          <span
            className={`block h-0.5 w-6 bg-[#f5f5f5] transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-[#f5f5f5] transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-[#f5f5f5] transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-[#2a2a2a] bg-[#111111] px-6 py-4 md:hidden"
        >
          <nav className="flex flex-col gap-4 text-sm text-[#a3a3a3]">
            <button onClick={() => scrollTo("problem")} className="text-left hover:text-[#f5f5f5]">
              課題
            </button>
            <button onClick={() => scrollTo("value")} className="text-left hover:text-[#f5f5f5]">
              提供価値
            </button>
            <button onClick={() => scrollTo("process")} className="text-left hover:text-[#f5f5f5]">
              導入ステップ
            </button>
            <button onClick={() => scrollTo("contact")} className="text-left hover:text-[#f5f5f5]">
              お問い合わせ
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="rounded-lg bg-[#60a5fa] px-5 py-2 text-center font-medium text-[#080808]"
            >
              無料相談
            </button>
          </nav>
        </motion.div>
      )}
    </header>
  );
}
