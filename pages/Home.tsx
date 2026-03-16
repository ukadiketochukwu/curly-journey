import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import GradientText from '../components/GlitchText';
import TrackCard from '../components/TrackCard';
import ImageSlideshow from '../components/ImageSlideshow';
import { GALLERY_ITEMS, LATEST_TRACKS, ABOUT_IMAGES } from '../data';
import { GalleryItem } from '../types';
import { X } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

const Home: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  return (
    <>
      {/* HERO SECTION */}
      <header className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-[84px]">
        <motion.div 
          style={{ y, opacity }}
          className="z-10 text-center flex flex-col items-center justify-center w-full"
        >
          <div className="relative scale-x-90 origin-center flex flex-col items-center">
             <GradientText 
              text="TEJIRI SONICS" 
              as="h1" 
              className="text-[7.5vw] md:text-[9vw] leading-[0.8] font-black tracking-tighter text-center mix-blend-overlay opacity-90 whitespace-nowrap" 
            />
             <h1 className="absolute inset-0 text-[7.5vw] md:text-[9vw] leading-[0.8] font-black tracking-tighter text-center text-transparent bg-clip-text bg-gradient-to-b from-[#EAE9E5] to-transparent opacity-20 pointer-events-none whitespace-nowrap">
               TEJIRI SONICS
             </h1>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-6 md:mt-8 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-12"
          >
            <div className="h-px w-8 md:w-12 bg-[#A68A64]" />
            <p className="text-[10px] md:text-sm font-mono uppercase tracking-[0.2em] text-[#A68A64]">
              love — music — create
            </p>
            <div className="h-px w-8 md:w-12 bg-[#A68A64]" />
          </motion.div>

          <motion.div 
            className="mt-12 md:mt-16 flex flex-col items-center justify-center gap-2 text-[#EAE9E5]/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ 
                opacity: { delay: 1.2, duration: 1 },
                y: { duration: 2, repeat: Infinity } 
            }}
          >
            <span className="text-[10px] uppercase tracking-widest text-center">Explore</span>
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </header>

      {/* VISUAL DIARY */}
      <section id="visual-diary" className="relative z-10 py-16 md:py-32 bg-[#121110]">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-24 px-6 md:px-12 border-b border-[#EAE9E5]/10 pb-8">
             <h2 className="text-3xl md:text-6xl font-heading font-bold uppercase leading-none">
              Visual <br/> 
              <span className="text-[#7D8A74]">Diary</span>
            </h2>
            <p className="mt-4 md:mt-0 text-gray-400 text-xs md:text-sm leading-relaxed md:text-right">
              A curated collection of moments and textures.
            </p>
          </div>

          <div className="hidden md:grid grid-cols-4 gap-4 auto-rows-[300px] px-12">
            {GALLERY_ITEMS.map((item, index) => (
              <motion.div
                key={item.id}
                className={`group relative overflow-hidden bg-[#1a1917] cursor-pointer ${item.span || 'col-span-1 row-span-1'}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedImage(item)}
              >
                <img 
                  src={item.src} 
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                   <p className="text-sm font-bold uppercase text-[#EAE9E5]">{item.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 px-6 pb-8 no-scrollbar">
             {GALLERY_ITEMS.slice(0, 8).map((item) => (
                <div 
                  key={item.id} 
                  className="snap-center shrink-0 w-[80vw] aspect-[3/4] relative overflow-hidden rounded-sm bg-[#1a1917]"
                  onClick={() => setSelectedImage(item)}
                >
                    <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                        <p className="text-xs text-[#A68A64] font-mono uppercase tracking-widest mb-1">Visual</p>
                        <p className="text-xl font-heading font-bold text-[#EAE9E5] uppercase leading-none">{item.caption}</p>
                    </div>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORKS */}
      <section id="selected-works" className="relative z-10 py-16 md:py-32 bg-[#161513]">
        <div className="max-w-[1800px] mx-auto">
          <div className="mb-12 px-6 md:px-12 flex items-center gap-4">
             <div className="w-2 h-2 md:w-3 md:h-3 bg-[#BF6849] rounded-full animate-pulse" />
             <h2 className="text-2xl md:text-5xl font-heading font-bold uppercase tracking-tight text-[#EAE9E5]">
               Selected Works
             </h2>
          </div>
          
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 px-12">
            {LATEST_TRACKS.map((track, i) => (
              <TrackCard key={i} track={track} index={i} />
            ))}
          </div>

          <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-6 px-6 pb-8 no-scrollbar">
            {LATEST_TRACKS.map((track, i) => (
               <div key={i} className="snap-center shrink-0 min-w-[85vw]">
                  <TrackCard track={track} index={i} />
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE STORY (ABOUT) */}
      <section id="the-story" className="relative z-10 py-16 md:py-40 px-6">
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
            <div className="relative order-2 lg:order-1">
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 1 }}
                 className="aspect-[3/4] overflow-hidden"
               >
                 <ImageSlideshow images={ABOUT_IMAGES} />
               </motion.div>
               <div className="absolute -top-8 -left-8 text-[#EAE9E5]/10 text-8xl font-heading font-bold z-[-1]">01</div>
            </div>

            <div className="space-y-8 order-1 lg:order-2">
               <h2 className="text-3xl md:text-6xl font-heading font-bold uppercase leading-[1.1]">
                 The <span className="text-[#A68A64]">Organic</span> <br/>
                 Algorithm
               </h2>
               <div className="space-y-6 text-gray-400 text-base md:text-lg font-light leading-relaxed">
                 <p>
                   Tejiri creates from a place that feels human — warm, alive, and guided by love. His sound lives between emotion and experimentation, blending field recordings, soulful textures, and modern synthesis into something honest.
                 </p>
                 <p>
                   Every piece of music begins with a feeling — sometimes stillness, sometimes chaos, sometimes love, but always truth.
                 </p>
                 <p>
                   The result is sound that moves. Sound that breathes. Sound that holds you. Sound that connects the head, the heart, and the spirit.
                 </p>
               </div>
            </div>
         </div>
      </section>

      {/* Gallery Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl max-h-[90vh] w-full flex flex-col items-center justify-center"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-20 p-2 text-[#EAE9E5] hover:text-[#BF6849] transition-colors bg-black/50 rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="relative w-full h-full overflow-hidden rounded-lg flex items-center justify-center bg-black">
                   <img 
                      src={selectedImage.src} 
                      alt={selectedImage.alt}
                      className="w-full h-full max-h-[80vh] object-contain"
                   />
              </div>

              <div className="mt-6 text-center">
                 <h3 className="text-2xl font-heading font-bold text-[#EAE9E5] uppercase">{selectedImage.caption}</h3>
                 <p className="text-[#A68A64] font-mono text-xs tracking-widest mt-2">{selectedImage.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Home;
