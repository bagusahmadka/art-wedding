"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send } from "lucide-react";

interface Wish {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

export default function GuestWishes() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [formData, setFormData] = useState({ name: "", message: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchWishes();
  }, []);

  const fetchWishes = async () => {
    const res = await fetch("/api/wishes");
    const data = await res.json();
    setWishes(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormData({ name: "", message: "" });
        fetchWishes();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-container bg-background">
      <div className="grid lg:grid-cols-2 gap-24">
        <div>
          <h2 className="text-5xl font-primary mb-8">Visitor Messages</h2>
          <p className="text-gray-500 mb-12 font-secondary leading-relaxed">
            Leave a digital signature and your well wishes in our artistic guestbook.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <input 
              type="text" 
              placeholder="Your Name"
              required
              value={formData.name}
              className="w-full bg-white border border-gray-200 p-4 outline-none focus:border-primary transition-all font-secondary"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <textarea 
              placeholder="Your artistic message..."
              required
              rows={5}
              value={formData.message}
              className="w-full bg-white border border-gray-200 p-4 outline-none focus:border-primary transition-all font-secondary resize-none"
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            />
            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-3"
            >
              {loading ? "Posting..." : "Send Message"}
              <Send size={16} />
            </button>
          </form>
        </div>

        <div className="h-[600px] overflow-y-auto pr-6 space-y-6 custom-scrollbar">
          <AnimatePresence>
            {wishes.map((wish, index) => (
              <motion.div 
                key={wish.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 border-l-4 border-accent shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <MessageSquare size={14} />
                  </div>
                  <h4 className="font-primary text-xl">{wish.name}</h4>
                </div>
                <p className="text-gray-600 font-secondary text-sm italic leading-relaxed">
                  "{wish.message}"
                </p>
                <p className="text-[10px] text-gray-400 mt-4 uppercase tracking-widest">
                  {new Date(wish.createdAt).toLocaleDateString()}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
