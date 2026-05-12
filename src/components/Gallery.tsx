"use client";

import { motion } from "framer-motion";
import { Image as ImageIcon } from "lucide-react";

export default function Gallery() {
  const items = [
    { src: "/images/art-1.png", title: "The First Gaze", category: "Oil on Canvas" },
    { src: "/images/art-2.png", title: "Eternal Vows", category: "Mixed Media" },
    { src: "/images/art-3.png", title: "Soulmates", category: "Digital Art" },
    { src: "/images/art-4.png", title: "Golden Hour", category: "Photography" },
    { src: "/images/art-5.png", title: "Togetherness", category: "Watercolor" },
    { src: "/images/art-6.png", title: "Future Canvas", category: "Abstract" },
  ];

  return (
    <section className="section-container bg-white">
      <div className="text-center mb-24">
        <h2 className="text-5xl md:text-7xl font-primary mb-6">Our Exhibition</h2>
        <p className="text-gray-400 uppercase tracking-[0.5em] text-xs">Capturing Moments of Art</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {items.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="gallery-frame overflow-hidden mb-6 aspect-square cursor-crosshair">
              <img 
                src={item.src} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-primary group-hover:text-primary transition-colors">{item.title}</h3>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{item.category}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
