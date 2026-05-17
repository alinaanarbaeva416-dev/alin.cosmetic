import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Star, MessageSquare, Send, User } from "lucide-react";
import { useLanguage } from "../LanguageContext";

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  rating: number;
  tag: string;
}

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "1",
      name: "Айпери",
      rating: 5,
      comment: "Абдан сонун каражат, терини жумшак кылат!",
      date: "2026-05-10"
    },
    {
      id: "2",
      name: "Жанна",
      rating: 4,
      comment: "Жакшы экен, бирок жыты бир аз өзгөчө.",
      date: "2026-05-12"
    }
  ]);

  const [newName, setNewName] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  if (!product) return null;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) return;

    const review: Review = {
      id: Date.now().toString(),
      name: newName,
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString().split('T')[0]
    };

    setReviews([review, ...reviews]);
    setNewName("");
    setNewComment("");
    setNewRating(5);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-rose-950/40 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-[#f8f0f2] rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-2xl border border-white/60"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/60 backdrop-blur-md flex items-center justify-center text-rose-950 hover:bg-rose-600 hover:text-white transition-all shadow-sm"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Product Image Area */}
            <div className="w-full md:w-1/2 relative bg-white">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6">
                <span className="bg-rose-600 text-white text-[10px] uppercase font-black tracking-widest px-4 py-1.5 rounded-full shadow-lg shadow-rose-200/50">
                  {product.tag}
                </span>
              </div>
            </div>

            {/* Content Area */}
            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto max-h-[80vh] md:max-h-none scrollbar-hide">
              <div className="space-y-6">
                <div>
                  <p className="text-rose-600 uppercase tracking-[0.3em] text-[10px] font-black mb-2">
                    {product.category}
                  </p>
                  <h2 className="text-3xl font-display font-black text-rose-950 leading-tight uppercase">
                    {product.name}
                  </h2>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex gap-1 text-rose-600">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-rose-600' : ''}`} />
                    ))}
                  </div>
                  <span className="text-sm font-black text-rose-950/40 uppercase tracking-widest">
                    {product.rating} / 5.0
                  </span>
                </div>

                <p className="text-3xl font-display font-black text-rose-600">
                  {product.price}
                </p>

                <p className="text-rose-800/60 leading-relaxed font-medium text-sm">
                  Бул каражат терини терең нымдап, азыктандыруу үчүн иштелип чыккан. Корей косметикасынын эң мыкты салттарында жасалган.
                </p>

                <button className="w-full bg-rose-600 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-rose-200/50 hover:bg-rose-700 transition-all">
                  {t.addToCart}
                </button>

                {/* Reviews Section */}
                <div className="pt-12 border-t border-rose-900/10">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-display font-black text-rose-950 uppercase tracking-tight flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-rose-600" />
                      {t.reviews}
                    </h3>
                  </div>

                  {/* Add Review Form */}
                  <form onSubmit={handleSubmitReview} className="space-y-4 mb-10 p-6 glass rounded-3xl border-white/60">
                    <h4 className="text-[10px] uppercase font-black tracking-widest text-rose-500 mb-2">{t.leaveReview}</h4>
                    <input 
                      type="text"
                      placeholder={t.name}
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className="w-full bg-white/40 border border-white/60 px-4 py-3 rounded-xl text-sm font-bold text-rose-950 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                      required
                    />
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className={`transition-colors ${newRating >= star ? 'text-rose-600' : 'text-rose-300'}`}
                        >
                          <Star className={`w-6 h-6 ${newRating >= star ? 'fill-rose-600' : ''}`} />
                        </button>
                      ))}
                    </div>
                    <textarea 
                      placeholder={t.comment}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      rows={3}
                      className="w-full bg-white/40 border border-white/60 px-4 py-3 rounded-xl text-sm font-bold text-rose-950 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                      required
                    />
                    <button type="submit" className="flex items-center justify-center gap-2 w-full bg-rose-600 text-white p-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-rose-700 shadow-lg shadow-rose-200/50">
                      <Send className="w-4 h-4" /> {t.submit}
                    </button>
                    <AnimatePresence>
                      {showSuccess && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-green-600 text-[10px] font-black uppercase tracking-widest text-center mt-2"
                        >
                          {t.reviewSuccess}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </form>

                  {/* Reviews List */}
                  <div className="space-y-6">
                    {reviews.length === 0 ? (
                      <p className="text-center text-rose-900/40 italic text-sm">{t.noReviews}</p>
                    ) : (
                      reviews.map((review) => (
                        <div key={review.id} className="space-y-2 p-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                                <User className="w-4 h-4" />
                              </div>
                              <span className="font-display font-black text-rose-950 text-sm uppercase tracking-tight">{review.name}</span>
                            </div>
                            <div className="flex gap-0.5">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-rose-600 text-rose-600' : 'text-rose-300'}`} />
                              ))}
                            </div>
                          </div>
                          <p className="text-rose-800/60 text-sm font-medium leading-relaxed pl-11">
                            {review.comment}
                          </p>
                          <p className="text-rose-900/20 text-[10px] font-black uppercase tracking-widest pl-11">
                            {review.date}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
