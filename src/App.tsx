import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ShoppingBag, Search, Menu, Instagram, MapPin, Phone, ArrowUpRight, Sparkles, Heart, Globe, ChevronDown } from "lucide-react";
import { ProductGrid } from "./components/ProductGrid";
import { AIConsultant } from "./components/AIConsultant";
import { FeaturedCard } from "./components/FeaturedCard";
import { FAQSection } from "./components/FAQSection";
import { useLanguage } from "./LanguageContext";
import { Language } from "./translations";

export default function App() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);
  const { t, language, setLanguage } = useLanguage();
  const [isLangOpen, setIsLangOpen] = useState(false);

  const languages: { code: Language; label: string }[] = [
    { code: "ky", label: "Кыргызча" },
    { code: "ru", label: "Русский" },
    { code: "en", label: "English" },
  ];

  return (
    <div className="relative min-h-screen bg-[#f8f0f2] overflow-x-hidden">
      {/* Background Mesh Gradient */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-rose-200 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-200 rounded-full blur-[120px] opacity-50"></div>
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-orange-100 rounded-full blur-[100px] opacity-40"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 h-20 flex justify-between items-center backdrop-blur-xl bg-white/40 border-b border-white/30">
        <div className="flex items-center gap-12">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-display font-black tracking-tighter text-rose-950"
          >
            ALIN.<span className="text-purple-600">COSMETIC</span>
          </motion.h1>
          <div className="hidden lg:flex gap-10 text-xs font-bold text-rose-950 uppercase tracking-widest">
            {[
              { id: "shop", label: t.shop },
              { id: "help", label: t.faq_short },
              { id: "about", label: t.about },
              { id: "contacts", label: t.contacts }
            ].map((item) => (
              <a key={item.id} href={`#${item.id}`} className="hover:text-rose-600 transition-colors relative group">
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-rose-600 transition-all group-hover:w-full" />
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 md:gap-6">
          {/* Language Switcher */}
          <div className="relative">
            <button 
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-full border border-rose-900/10 hover:bg-white/50 transition-all text-xs font-bold text-rose-950 uppercase"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline">{languages.find(l => l.code === language)?.label}</span>
              <span className="sm:hidden">{language.toUpperCase()}</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${isLangOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {isLangOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full right-0 mt-2 w-32 glass rounded-2xl overflow-hidden border-white/60 z-50"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-3 text-xs font-bold uppercase transition-colors hover:bg-rose-600 hover:text-white ${
                        language === lang.code ? "bg-rose-600 text-white" : "text-rose-950"
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center border border-white/50 cursor-pointer text-rose-950 hover:bg-white transition-colors hidden sm:flex">
            <Search className="w-5 h-5" />
          </div>
          <div className="relative">
            <button className="px-6 py-2 rounded-full bg-rose-600 text-white text-xs font-bold shadow-lg shadow-rose-200/50 hover:bg-rose-700 transition-all cursor-pointer uppercase tracking-widest whitespace-nowrap">
              {t.cart} (3)
            </button>
          </div>
          <button className="lg:hidden text-rose-950 hover:text-rose-600">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1 rounded-full bg-white/50 border border-white/60 text-[10px] font-black text-rose-600 uppercase tracking-tighter"
            >
              ✨ {t.trend}
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-8xl font-display font-black leading-[0.9] text-rose-950 tracking-tight uppercase"
            >
              {t.heroTitle} <br/>
              <span className="gradient-text italic font-serif font-light lowercase">— {t.heroSubtitle}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-rose-800/80 font-light max-w-md leading-relaxed"
            >
              {t.heroDesc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6 pt-4"
            >
              <button className="px-10 py-5 rounded-2xl bg-black text-white font-bold text-lg hover:scale-105 transition-transform shadow-2xl shadow-black/20 cursor-pointer uppercase">
                {t.viewCatalog}
              </button>
              <button className="px-10 py-5 rounded-2xl backdrop-blur-lg bg-white/40 border border-white/60 text-rose-950 font-bold text-lg hover:bg-white/60 transition-all cursor-pointer uppercase">
                {t.select}
              </button>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="lg:col-span-5 relative"
          >
            <FeaturedCard />
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="relative z-10">
        <ProductGrid />

        {/* Feature Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto glass rounded-[3rem] p-12 md:p-24 overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 grayscale group-hover:grayscale-0 transition-all duration-700 pointer-events-none">
              <img 
                src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800" 
                alt="Feature" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative z-10 max-w-lg space-y-8">
              <h2 className="text-5xl md:text-7xl font-display font-light leading-tight text-rose-950">
                {t.innovation} <br /> <span className="text-rose-600 italic font-serif">{t.care}</span>
              </h2>
              <p className="text-lg text-rose-800/60 leading-relaxed">
                {t.innovationDesc}
              </p>
              <div className="grid grid-cols-2 gap-8 pt-6">
                <div>
                  <h4 className="text-3xl font-display font-bold text-rose-600">98%</h4>
                  <p className="text-[10px] uppercase font-black text-rose-900/40 mt-2 tracking-widest">{t.naturalIngredients}</p>
                </div>
                <div>
                  <h4 className="text-3xl font-display font-bold text-rose-600">24/7</h4>
                  <p className="text-[10px] uppercase font-black text-rose-900/40 mt-2 tracking-widest">{t.aiSupport}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Philosophy Section */}
        <section className="py-32 px-6 flex items-center justify-center text-center">
          <div className="max-w-4xl space-y-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="w-24 h-24 rounded-full border border-rose-500/30 flex items-center justify-center mx-auto"
            >
              <Heart className="w-10 h-10 text-rose-600" />
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-display font-light italic text-rose-950 leading-tight">
              "{t.philosophy}"
            </h2>
            <div className="w-20 h-px bg-rose-600 mx-auto" />
            <p className="text-xl font-serif italic text-rose-900/40">— {t.founder}</p>
          </div>
        </section>
      </main>

      {/* FAQ Section */}
      <FAQSection />

      {/* Footer */}
      <footer className="relative z-10 bg-white/20 backdrop-blur-md py-20 px-6 border-t border-white/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-16">
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-3xl font-display font-black text-rose-950 uppercase">ALIN.<span className="text-purple-600">COSMETIC</span></h2>
            <p className="text-rose-900/40 leading-relaxed font-bold text-[10px] uppercase tracking-widest">
              {t.footerInfo}
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/alin.cosmetic_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-white/50 flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all text-rose-950"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/996220681501" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-white/50 flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all text-rose-950"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-[10px] uppercase font-black tracking-widest text-rose-950/40">{t.menu}</h4>
            <ul className="space-y-4 text-rose-950/60 text-sm font-bold uppercase tracking-tighter">
              <li><a href="#shop" className="hover:text-rose-600 transition-colors uppercase">{t.shop}</a></li>
              <li><a href="#help" className="hover:text-rose-600 transition-colors uppercase">{t.faq_short}</a></li>
              <li><a href="#about" className="hover:text-rose-600 transition-colors uppercase">{t.about}</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] uppercase font-black tracking-widest text-rose-950/40">{t.help}</h4>
            <ul className="space-y-4 text-rose-950/60 text-sm font-bold uppercase tracking-tighter">
              <li><a href="#help" className="hover:text-rose-600 transition-colors uppercase">{t.delivery}</a></li>
              <li><a href="#help" className="hover:text-rose-600 transition-colors uppercase">{t.payment}</a></li>
              <li><a href="#help" className="hover:text-rose-600 transition-colors uppercase">{t.questions}</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] uppercase font-black tracking-widest text-rose-950/40">{t.deliveryInfoTitle}</h4>
            <div className="space-y-4 text-rose-950/60 text-sm font-bold uppercase tracking-tighter">
              <div>
                <p className="text-[8px] text-rose-900/40 mb-1">{t.deliveryTime}</p>
                <p>{t.deliveryTimeValue}</p>
              </div>
              <div>
                <p className="text-[8px] text-rose-900/40 mb-1">{t.deliveryCost}</p>
                <p>{t.deliveryCostValue}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] uppercase font-black tracking-widest text-rose-950/40">{t.address}</h4>
            <div className="space-y-4">
              <div className="flex gap-4 items-start text-rose-950/60">
                <MapPin className="w-5 h-5 text-rose-600 shrink-0" />
                <p className="font-bold text-sm tracking-tighter">{t.location}</p>
              </div>
              <a 
                href="https://wa.me/996220681501" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex gap-4 items-start text-rose-950/60 hover:text-rose-600 transition-colors"
              >
                <Phone className="w-5 h-5 text-rose-600 shrink-0" />
                <p className="font-bold text-sm">{t.phone}</p>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Assistant */}
      <AIConsultant />
    </div>
  );
}
