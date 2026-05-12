"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, Clock } from "lucide-react";
import { weddingConfig } from "@/config/wedding.config";

export default function EventDetail() {
  return (
    <section className="section-container border-y border-gray-100">
      <div className="grid lg:grid-cols-2 gap-24 items-center">
        {/* Gallery Style Quote */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <span className="absolute -top-20 -left-10 text-[20rem] font-primary text-gray-50 leading-none select-none">"</span>
          <p className="text-3xl md:text-4xl font-primary italic leading-relaxed text-secondary z-10 relative">
            {weddingConfig.greeting.verse}
          </p>
          <p className="mt-8 text-accent font-secondary tracking-widest uppercase text-sm">— {weddingConfig.greeting.verseSource}</p>
        </motion.div>

        {/* Exhibition Details (Events) */}
        <div className="space-y-16">
          {weddingConfig.events.map((event, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="art-card"
            >
              <div className="flex justify-between items-start mb-8 border-b border-gray-100 pb-4">
                <h3 className="text-3xl font-primary uppercase tracking-tighter">{event.name}</h3>
                <div className="bg-primary/10 text-primary px-3 py-1 text-[10px] tracking-widest uppercase">Exhibition {index + 1}</div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-primary">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest">Date</p>
                    <p className="font-secondary font-medium">{event.displayDate}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-primary">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest">Opening Hours</p>
                    <p className="font-secondary font-medium">{event.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-primary">
                    <MapPin size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400 uppercase tracking-widest">Venue</p>
                    <p className="font-secondary font-medium mb-4">{event.venue}</p>
                    <a 
                      href={event.mapsUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-outline text-[10px] py-2 px-4 inline-block"
                    >
                      View Map
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
