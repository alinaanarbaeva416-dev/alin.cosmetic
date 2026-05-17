import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useLanguage } from "../LanguageContext";

export function FAQSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: t.q1, a: t.a1 },
    { q: t.q2, a: t.a2 },
    { q: t.q3, a: t.a3 },
    { q: t.q4, a: t.a4 },
  ];

  return (
    <section id="help" className="py-32 px-6 bg-white/30 backdrop-blur-sm">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <HelpCircle className="w-5 h-5 text-rose-600" />
            <span className="text-[10px] uppercase font-black tracking-widest text-rose-600">
              {t.help}
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-black text-rose-950 uppercase tracking-tighter">
            {t.faq}
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass rounded-3xl border-white/60 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-8 py-6 flex items-center justify-between text-left group"
              >
                <span className="text-lg font-display font-bold text-rose-950 uppercase tracking-tight group-hover:text-rose-600 transition-colors">
                  {faq.q}
                </span>
                <ChevronDown 
                  className={`w-6 h-6 text-rose-400 transition-transform duration-500 ${
                    openIndex === idx ? "rotate-180 text-rose-600" : ""
                  }`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "circOut" }}
                  >
                    <div className="px-8 pb-8 text-rose-800/70 font-medium leading-relaxed border-t border-rose-900/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
