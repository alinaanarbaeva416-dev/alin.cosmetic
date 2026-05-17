import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Star, Heart, ShoppingBag, Eye } from "lucide-react";
import { useLanguage } from "../LanguageContext";
import { ProductModal } from "./ProductModal";

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  rating: number;
  tag: string;
}

export function ProductGrid() {
  const { t } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getTranslatedTag = (tag: string) => {
    switch (tag) {
      case "Топ Сатуу": return t.bestSeller;
      case "Хит": return t.hit;
      case "Органика": return t.organic;
      case "Премиум": return t.premium;
      case "Жаңы": return t.new;
      case "Классика": return t.classic;
      case "Увлажнение": return t.moisturizing;
      case "Очищение": return t.cleansing;
      default: return tag;
    }
  };

  const PRODUCTS: Product[] = [
    {
      id: 1,
      name: "Heartleaf 77% Soothing Toner",
      category: "Anua",
      price: "1,450 KGS",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143af7be?auto=format&fit=crop&q=80&w=800",
      rating: 4.9,
      tag: "Топ Сатуу"
    },
    {
      id: 2,
      name: "Birch Juice Sunscreen",
      category: "Round Lab",
      price: "1,650 KGS",
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d521?auto=format&fit=crop&q=80&w=800",
      rating: 5.0,
      tag: "Хит"
    },
    {
      id: 3,
      name: "Centella Ampoule",
      category: "Skin1004",
      price: "1,200 KGS",
      image: "https://images.unsplash.com/photo-1601049541289-9b1b7be97407?auto=format&fit=crop&q=80&w=800",
      rating: 4.8,
      tag: "Органика"
    },
    {
      id: 4,
      name: "The Real Noni Glow",
      category: "Celimax",
      price: "1,800 KGS",
      image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800",
      rating: 4.9,
      tag: "Премиум"
    },
    {
      id: 5,
      name: "Rice + Probiotics Sun",
      category: "Beauty of Joseon",
      price: "1,550 KGS",
      image: "https://images.unsplash.com/photo-1590156221170-cc39b7a44a7c?auto=format&fit=crop&q=80&w=800",
      rating: 5.0,
      tag: "Жаңы"
    },
    {
      id: 6,
      name: "Snail 96 Mucin Power",
      category: "COSRX",
      price: "1,350 KGS",
      image: "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?auto=format&fit=crop&q=80&w=800",
      rating: 4.9,
      tag: "Классика"
    },
    {
      id: 7,
      name: "Dive-In Serum",
      category: "Torriden",
      price: "1,700 KGS",
      image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800",
      rating: 4.8,
      tag: "Увлажнение"
    },
    {
      id: 8,
      name: "Heartleaf Pore Oil",
      category: "Anua",
      price: "1,600 KGS",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800",
      rating: 4.7,
      tag: "Очищение"
    }
  ];

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <section id="shop" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-rose-600 uppercase tracking-[0.3em] text-[10px] font-black"
            >
              {t.ourCollection}
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-display font-black leading-tight text-rose-950 uppercase"
            >
              {t.productTitle} <br /> <span className="font-serif italic font-light lowercase">— {t.productSubtitle}</span>
            </motion.h2>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 border border-rose-900/10 px-8 py-4 rounded-full hover:bg-rose-600 hover:text-white transition-all group font-bold text-sm tracking-widest uppercase"
          >
            {t.allProducts} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
              onClick={() => handleOpenModal(product)}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[40px] mb-6 glass border-white/50">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-rose-600 scale-0 group-hover:scale-100 transition-transform duration-300">
                    <Eye className="w-6 h-6" />
                  </div>
                </div>
                <div className="absolute top-6 left-6">
                  <span className="bg-white/60 backdrop-blur-md text-[10px] uppercase font-black tracking-widest px-4 py-1.5 rounded-full border border-white/80 text-rose-950 shadow-sm">
                    {getTranslatedTag(product.tag)}
                  </span>
                </div>
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <motion.button 
                    whileHover={{ scale: 1.2 }} 
                    className="p-3 bg-white text-rose-600 rounded-full shadow-2xl"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Like logic
                    }}
                  >
                    <Heart className="w-5 h-5" />
                  </motion.button>
                </div>
                <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <button 
                    className="w-full bg-rose-600 text-white py-4 rounded-3xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-rose-200/50 hover:bg-rose-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Add to cart logic
                    }}
                  >
                    <ShoppingBag className="w-5 h-5" /> {t.addToCart}
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start px-2">
                <div>
                  <p className="text-rose-950/40 text-[10px] uppercase font-black tracking-widest mb-1">{product.category}</p>
                  <h3 className="text-xl font-display font-bold text-rose-950 mb-half group-hover:text-rose-600 transition-colors tracking-tight uppercase">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-rose-400 text-rose-400" />
                    <span className="text-xs font-black text-rose-950/60 uppercase">{product.rating} / 5.0</span>
                  </div>
                </div>
                <p className="text-xl font-display font-black text-rose-600 whitespace-nowrap">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <ProductModal 
        product={selectedProduct} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </section>
  );
}

