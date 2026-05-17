import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useLanguage } from "../LanguageContext";

const FEATURED_ITEMS = [
  {
    id: 1,
    name: "Heartleaf 77%",
    type: "Toner",
    brand: "Anua",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=1200",
    color: "bg-rose-100/50"
  },
  {
    id: 2,
    name: "Birch Juice",
    type: "Sunscreen",
    brand: "Round Lab",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d521?auto=format&fit=crop&q=80&w=1200",
    color: "bg-blue-100/50"
  },
  {
    id: 3,
    name: "Noni Glow",
    type: "Ampoule",
    brand: "Celimax",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7be97407?auto=format&fit=crop&q=80&w=1200",
    color: "bg-orange-100/50"
  }
];

export function FeaturedCard() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % FEATURED_ITEMS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[500px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 1.1, rotate: 2 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="absolute inset-0"
        >
          <div className="relative h-full w-full rounded-[60px] overflow-hidden glass border-white/50 group">
            <img
              src={FEATURED_ITEMS[index].image}
              alt={FEATURED_ITEMS[index].name}
              className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 via-transparent to-transparent" />
            
            {/* Overlay Info */}
            <div className="absolute bottom-10 left-10 right-10 p-8 glass rounded-[40px] border-white/40 backdrop-blur-2xl shadow-2xl">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-3 h-3 text-rose-600" />
                <p className="text-[10px] uppercase font-black tracking-widest text-rose-900/60">
                   {t.featured} • {FEATURED_ITEMS[index].brand}
                </p>
              </div>
              <div className="flex justify-between items-end">
                <h3 className="text-3xl font-display font-black text-rose-950 leading-tight uppercase tracking-tighter">
                  {FEATURED_ITEMS[index].name} <br /> 
                   <span className="font-serif italic font-light lowercase text-rose-600/80">{FEATURED_ITEMS[index].type === 'Toner' ? t.cleansing : t.care}</span>
                </h3>
                <motion.button 
                  whileHover={{ scale: 1.1, rotate: 45 }}
                  className="w-14 h-14 bg-rose-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-rose-500/30"
                >
                  <ArrowUpRight className="w-7 h-7" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 -right-6 w-24 h-24 glass rounded-full flex items-center justify-center border-white/60 z-20 shadow-2xl"
      >
        <div className="text-center">
          <p className="text-[8px] font-black uppercase text-rose-900/40 tracking-tighter">Rating</p>
          <p className="text-xl font-display font-black text-rose-600">5.0</p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-4 -left-4 px-6 py-3 glass rounded-2xl border-white/60 z-20 shadow-2xl flex items-center gap-3"
      >
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <p className="text-[10px] font-black uppercase text-rose-950 tracking-widest">In Stock</p>
      </motion.div>

      {/* Slide Indicators */}
      <div className="absolute top-10 left-10 flex gap-2 z-20">
        {FEATURED_ITEMS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              index === i ? "w-8 bg-rose-600" : "w-4 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
