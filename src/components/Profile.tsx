"use client";

import { motion } from "framer-motion";
import { weddingConfig } from "@/config/wedding.config";

export default function Profile() {
  const { groom, bride } = weddingConfig.couple;

  const ArtistCard = ({ name, parents, label, photo, bio }: any) => (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="flex flex-col items-center text-center p-8"
    >
      <div className="gallery-frame mb-12 w-full max-w-sm aspect-[4/5] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
        <img 
          src={photo} 
          alt={name} 
          className="w-full h-full object-cover"
        />
      </div>
      
      <p className="text-accent uppercase tracking-[0.3em] text-xs mb-4">{label}</p>
      <h3 className="text-4xl md:text-5xl font-primary mb-4">{name}</h3>
      <p className="text-gray-500 text-sm italic mb-2 tracking-widest">{parents}</p>
    </motion.div>
  );

  return (
    <section className="section-container bg-background">
      <div className="text-center mb-24">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-5xl md:text-7xl font-primary mb-6"
        >
          The Curators
        </motion.h2>
        <p className="text-gray-400 uppercase tracking-[0.5em] text-xs">A Story of Two Souls</p>
      </div>

      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
        {weddingConfig.couple.displayOrder === "groom-first" ? (
          <>
            <ArtistCard 
              name={groom.fullName} 
              photo={groom.photo} 
              parents={groom.parents} 
              label={groom.parentLabel} 
            />
            <div className="hidden md:flex items-center justify-center h-full pt-32">
              <span className="text-8xl font-primary text-gray-200">&</span>
            </div>
            <div className="md:col-start-2">
              <ArtistCard 
                name={bride.fullName} 
                photo={bride.photo} 
                parents={bride.parents} 
                label={bride.parentLabel} 
              />
            </div>
          </>
        ) : (
          <>
            <ArtistCard 
              name={bride.fullName} 
              photo={bride.photo} 
              parents={bride.parents} 
              label={bride.parentLabel} 
            />
             <div className="hidden md:flex items-center justify-center h-full pt-32">
              <span className="text-8xl font-primary text-gray-200">&</span>
            </div>
            <div className="md:col-start-2">
              <ArtistCard 
                name={groom.fullName} 
                photo={groom.photo} 
                parents={groom.parents} 
                label={groom.parentLabel} 
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
