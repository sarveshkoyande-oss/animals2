/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Music, Languages, Info, ChevronRight } from "lucide-react";
import { ANIMALS_LYRICS, Song } from "./data/lyrics";
import albumArt from "./assets/images/animals_album_art_1779715420872.png";

export default function App() {
  const [selectedSong, setSelectedSong] = useState<Song>(ANIMALS_LYRICS[0]);
  const [showMarathi, setShowMarathi] = useState(true);
  const [showEnglish, setShowEnglish] = useState(true);

  return (
    <div className="h-screen w-full bg-[#0F0F0F] text-[#E0E0E0] font-sans flex overflow-hidden">
      {/* Background Graphic Strategy: Preserve the generated art but make it very subtle */}
      <div className="fixed inset-0 z-0 opacity-10 grayscale brightness-50 pointer-events-none">
        <img
          src={albumArt}
          alt="Animals Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-transparent to-[#0A0A0A]" />
      </div>

      {/* Left Sidebar: Album Information & Tracklist */}
      <aside className="w-[400px] h-full border-r border-white/10 flex flex-col p-12 justify-between relative z-10 bg-[#121212]/90 backdrop-blur-sm shrink-0">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="px-2 py-0.5 bg-accent text-[10px] font-bold uppercase tracking-wider text-black">Classic Rock</span>
            <span className="text-[10px] uppercase tracking-[0.2em] opacity-50">1977 • पिंक फ्लॉइड</span>
          </div>
          
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-7xl font-black uppercase leading-[0.85] tracking-tighter mb-6 text-white"
          >
            प्राणी<br/>
            <span className="text-accent">ANIMALS</span>
          </motion.h1>

          <p className="text-sm text-white/50 mb-12 max-w-[280px] leading-relaxed italic">
            जॉर्ज ऑर्वेलच्या 'ॲनिमल फार्म'वर आधारित एक सामाजिक आणि राजकीय भाष्य.
          </p>

          <nav className="space-y-4">
            <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/20 mb-6">Tracklist</h2>
            {ANIMALS_LYRICS.map((song, index) => (
              <button
                key={song.id}
                onClick={() => setSelectedSong(song)}
                className={`w-full text-left group transition-all duration-300 relative ${
                  selectedSong.id === song.id ? 'pl-4' : 'hover:pl-2'
                }`}
              >
                {selectedSong.id === song.id && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent" />
                )}
                <div className="flex items-baseline gap-4">
                  <span className={`text-xs font-mono ${selectedSong.id === song.id ? 'text-accent' : 'opacity-30'}`}>
                    0{index + 1}
                  </span>
                  <div className="flex flex-col">
                    <span className={`transition-all ${
                      selectedSong.id === song.id 
                        ? 'text-xl font-bold tracking-tight text-white' 
                        : 'text-lg font-medium tracking-tight opacity-50'
                    }`}>
                      {song.titleMr}
                    </span>
                    {selectedSong.id === song.id && (
                      <span className="text-[10px] uppercase tracking-widest text-accent mt-1 animate-pulse">Now Playing</span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-4">
            <div className="flex gap-4">
              <button 
                onClick={() => setShowEnglish(!showEnglish)}
                className={`text-[10px] uppercase tracking-widest px-3 py-1 rounded border transition-all ${showEnglish ? 'bg-white/10 border-white/20 text-white' : 'bg-transparent border-white/5 text-white/20'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setShowMarathi(!showMarathi)}
                className={`text-[10px] uppercase tracking-widest px-3 py-1 rounded border transition-all ${showMarathi ? 'bg-accent/10 border-accent/20 text-accent' : 'bg-transparent border-white/5 text-white/20'}`}
              >
                मराठी
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 border border-white/10 flex items-center justify-center rounded-full hover:border-accent hover:text-accent transition-colors cursor-pointer group">
              <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-current border-b-[6px] border-b-transparent ml-1"></div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-widest opacity-40 mb-1">Time Elapsed</div>
              <div className="text-lg font-mono">0{ANIMALS_LYRICS.indexOf(selectedSong) + 1}:00</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Main: Lyrics Display */}
      <main className="flex-1 h-full relative flex flex-col justify-center items-center bg-[#0A0A0A] p-12 md:p-24 overflow-y-auto">
        {/* Background Accent Gradient */}
        <div className="absolute inset-0 flex items-end justify-center opacity-5 pointer-events-none">
          <div className="w-full h-1/2 bg-gradient-to-t from-accent to-transparent"></div>
        </div>

        <section className="relative z-10 w-full max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSong.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-16"
            >
              <div className="mb-20 text-center md:text-left">
                <h3 className="text-xs uppercase tracking-[0.5em] text-accent font-bold mb-4">Lyrics / लिरिक्स</h3>
                <h2 className="text-4xl md:text-6xl font-black text-white">{selectedSong.title}</h2>
              </div>

              <div className="space-y-16">
                {selectedSong.lyrics.map((line, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-6"
                  >
                    {showEnglish && (
                      <p className="text-2xl md:text-3xl text-white/30 font-medium leading-snug tracking-tight hover:text-white/60 transition-colors duration-500">
                        {line.en}
                      </p>
                    )}
                    
                    {showMarathi && (
                      <div className={`py-6 px-0 ${showEnglish ? 'border-t border-white/5' : ''}`}>
                        <p className="text-4xl md:text-5xl font-black text-white leading-[1.2] tracking-tighter">
                          {line.mr}
                        </p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Album Metadata at bottom of scroll */}
              <div className="pt-32 pb-20 opacity-20 flex justify-between items-end border-t border-white/5">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] mb-2">LP Record</div>
                  <div className="text-xl font-bold">SIDE {ANIMALS_LYRICS.indexOf(selectedSong) < 3 ? 'A' : 'B'}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-[0.2em] mb-2">Original Release</div>
                  <div className="text-xl font-bold">JAN 1977</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Progress Bar at Bottom of Viewport */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/5 overflow-hidden">
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: (ANIMALS_LYRICS.indexOf(selectedSong) + 1) / ANIMALS_LYRICS.length }}
            className="h-full bg-accent origin-left"
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        </div>
        
        {/* Decorative Overlay Label */}
        <div className="absolute top-1/2 right-6 -translate-y-1/2 flex items-center gap-6 pointer-events-none hidden lg:flex">
          <div className="w-[1px] h-32 bg-white/10"></div>
          <span className="[writing-mode:vertical-rl] text-[10px] uppercase tracking-[0.6em] opacity-20 rotate-180 font-bold whitespace-nowrap">
            सत्य आणि क्रूरता • TRUTH & CRUELTY
          </span>
          <div className="w-[1px] h-32 bg-white/10"></div>
        </div>
      </main>
    </div>
  );
}

