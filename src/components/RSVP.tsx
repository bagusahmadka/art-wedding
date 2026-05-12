"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function RSVP() {
  const [formData, setFormData] = useState({
    name: "",
    status: "Hadir",
    guestCount: 1,
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) setSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-container bg-secondary text-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-primary mb-6">RSVP</h2>
          <p className="text-gray-400 uppercase tracking-widest text-xs">Confirm Your Attendance</p>
        </div>

        {success ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/10 p-12 text-center border border-white/20"
          >
            <h3 className="text-2xl font-primary mb-4">Thank You!</h3>
            <p className="text-gray-300">Your presence will be a masterpiece in our celebration.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Full Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-transparent border-b border-white/20 py-4 focus:border-accent outline-none transition-all font-secondary"
                placeholder="Enter your name"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Attendance</label>
                <select 
                  className="w-full bg-transparent border-b border-white/20 py-4 focus:border-accent outline-none transition-all font-secondary"
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Hadir" className="text-black">Will Attend</option>
                  <option value="Tidak Hadir" className="text-black">Respectfully Decline</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500">Number of Guests</label>
                <input 
                  type="number" 
                  min="1"
                  max="10"
                  defaultValue="1"
                  className="w-full bg-transparent border-b border-white/20 py-4 focus:border-accent outline-none transition-all font-secondary"
                  onChange={(e) => setFormData({...formData, guestCount: parseInt(e.target.value)})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] text-gray-500">A Message for Us</label>
              <textarea 
                rows={4}
                className="w-full bg-transparent border border-white/10 p-4 focus:border-accent outline-none transition-all font-secondary resize-none"
                placeholder="Write your artistic message..."
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-accent hover:bg-white hover:text-secondary text-white py-6 flex items-center justify-center gap-3 transition-all duration-500 uppercase tracking-[0.4em] text-xs font-bold"
            >
              {loading ? "Processing..." : "Submit RSVP"}
              <Send size={16} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
