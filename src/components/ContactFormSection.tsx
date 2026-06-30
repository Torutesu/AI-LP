"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="border-t border-[#2a2a2a] bg-[#111111] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 block text-sm font-medium tracking-widest text-[#60a5fa] uppercase">
            Contact
          </span>
          <h2 className="mb-12 text-3xl font-bold leading-tight tracking-tight text-[#f5f5f5] sm:text-4xl">
            お問い合わせ
          </h2>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-xl border border-[#2a2a2a] bg-[#171717] p-12 text-center"
          >
            <div className="mb-4 text-4xl">✓</div>
            <h3 className="mb-2 text-xl font-bold text-[#f5f5f5]">送信されました</h3>
            <p className="text-[#a3a3a3]">
              お問い合わせいただきありがとうございます。
              <br />
              担当者より折り返しご連絡いたします。
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <label htmlFor="company" className="mb-2 block text-sm font-medium text-[#a3a3a3]">
                会社名 <span className="text-[#ef4444]">*</span>
              </label>
              <input
                id="company"
                type="text"
                required
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#171717] px-4 py-3 text-[#f5f5f5] placeholder-[#525252] outline-none transition-colors focus:border-[#60a5fa]"
                placeholder="株式会社〇〇"
              />
            </div>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-[#a3a3a3]">
                氏名 <span className="text-[#ef4444]">*</span>
              </label>
              <input
                id="name"
                type="text"
                required
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#171717] px-4 py-3 text-[#f5f5f5] placeholder-[#525252] outline-none transition-colors focus:border-[#60a5fa]"
                placeholder="山田 太郎"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#a3a3a3]">
                メールアドレス <span className="text-[#ef4444]">*</span>
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#171717] px-4 py-3 text-[#f5f5f5] placeholder-[#525252] outline-none transition-colors focus:border-[#60a5fa]"
                placeholder="taro@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-[#a3a3a3]">
                相談したい内容
              </label>
              <textarea
                id="message"
                rows={5}
                className="w-full rounded-lg border border-[#2a2a2a] bg-[#171717] px-4 py-3 text-[#f5f5f5] placeholder-[#525252] outline-none transition-colors focus:border-[#60a5fa] resize-y"
                placeholder="お気軽にご相談ください"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#60a5fa] px-8 py-4 text-base font-semibold text-[#080808] transition-all hover:bg-[#3b82f6]"
            >
              送信する
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
}
