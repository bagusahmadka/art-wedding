"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/components/Hero";
import Profile from "@/components/Profile";
import EventDetail from "@/components/EventDetail";
import Gallery from "@/components/Gallery";
import RSVP from "@/components/RSVP";
import GuestWishes from "@/components/GuestWishes";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-x-hidden">
      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            exit={{ y: "-100%" }}
            transition={{ duration: 1.5, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="fixed inset-0 z-[100] bg-secondary flex items-center justify-center text-white"
          >
            <div className="text-center p-12 border border-white/10">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-primary mb-8"
              >
                The Art of Love
              </motion.h1>
              <button 
                onClick={() => setIsOpen(true)}
                className="btn-outline border-white text-white hover:bg-white hover:text-secondary"
              >
                Open Exhibition
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <Hero />
            <div className="bg-background">
              <Profile />
              <EventDetail />
              <Gallery />
              <RSVP />
              <GuestWishes />
            </div>
            
            {/* Simple Footer */}
            <footer className="py-12 bg-secondary text-white text-center">
              <p className="font-primary text-2xl mb-4">Danang & Alin</p>
              <p className="text-[10px] tracking-[0.5em] uppercase opacity-40">Artistic Journey • 2026</p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
