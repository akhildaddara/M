import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowDown, Heart, Sparkles } from 'lucide-react';
import Scene3D from './components/Scene3D';
import IntroCurtain from './components/IntroCurtain';
import PhotoGallery3D from './components/PhotoGallery3D';
import AffirmationBubbles from './components/AffirmationBubbles';
import LoveLetter3D from './components/LoveLetter3D';
import MusicPlayerBar from './components/MusicPlayerBar';
import {
  DoodleHeart,
  DoodleJasmine,
  DoodleSparkles,
  DoodleUnderline,
} from './components/DoodleArt';
import { useMullaAudio } from './hooks/useMullaAudio';

export default function App() {
  const {
    isPlaying,
    progress,
    duration,
    volume,
    setVolume,
    hasStarted,
    startMusic,
    togglePlay,
    seek,
    audioEnergyRef,
  } = useMullaAudio();

  const scrollProgressRef = useRef(0);
  const hugPulseRef = useRef(0);
  const [hugToast, setHugToast] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current =
        maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const trigger3DHug = () => {
    hugPulseRef.current = 1;
    setHugToast(true);
    confetti({
      particleCount: 55,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#fb7185', '#fda4af', '#fbbf24', '#fefce8'],
    });
    setTimeout(() => setHugToast(false), 3200);
  };

  return (
    <div className="relative min-h-screen text-amber-50 font-sans overflow-x-hidden">
      {/* Persistent 3D WebGL Universe */}
      <Scene3D
        audioEnergyRef={audioEnergyRef}
        scrollProgressRef={scrollProgressRef}
        hugPulseRef={hugPulseRef}
      />

      {/* Entry Curtain */}
      <IntroCurtain visible={!hasStarted} onEnter={startMusic} />

      {/* Minimal Floating Top Nav */}
      <header className="relative z-20 flex items-center justify-between px-6 sm:px-10 py-6 max-w-6xl mx-auto">
        <div className="flex items-center gap-2.5">
          <DoodleHeart className="w-7 h-7 text-rose-300" />
          <span className="font-doodle text-2xl text-amber-100">
            always yours
          </span>
        </div>

        <nav className="hidden sm:flex items-center gap-6 text-sm text-amber-100/80">
          <a href="#memories" className="hover:text-rose-300 transition">
            Our Memories
          </a>
          <a href="#reminders" className="hover:text-rose-300 transition">
            Pop a Doubt
          </a>
          <a href="#letter" className="hover:text-rose-300 transition">
            My Letter
          </a>
        </nav>

        <button
          onClick={trigger3DHug}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-400/15 hover:bg-rose-400/25 border border-rose-300/35 text-rose-200 text-xs sm:text-sm font-medium transition"
        >
          <Heart className="w-3.5 h-3.5 fill-rose-300 text-rose-300" />
          <span>Need a Hug?</span>
        </button>
      </header>

      {/* Hug Toast Notification */}
      {hugToast && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full bg-[#1a1333]/95 border border-rose-300/50 shadow-[0_0_35px_rgba(253,164,175,0.4)] text-amber-50 font-doodle text-xl"
        >
          🤍 Sending you the biggest hug right now. I&apos;m always here for you.
        </motion.div>
      )}

      {/* Hero Section */}
      <main>
        <section className="relative z-10 min-h-[85vh] flex items-center px-6 sm:px-10 max-w-6xl mx-auto py-12">
          <div className="max-w-xl relative">
            {/* Doodle Accents */}
            <motion.div
              animate={{ rotate: [-5, 5, -5], y: [-4, 4, -4] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute -top-12 -left-6 text-amber-200/80 pointer-events-none"
            >
              <DoodleJasmine className="w-16 h-16" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-amber-200 text-xs uppercase tracking-[0.2em] mb-6">
                <Sparkles className="w-3.5 h-3.5 text-rose-300" />
                <span>A safe place built just for you</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.08] text-amber-50">
                You Are{' '}
                <span className="italic text-rose-300">Not</span> a Failure.
                <br />
                You Are{' '}
                <span className="relative inline-block text-amber-300">
                  Enough
                  <DoodleUnderline className="w-full text-rose-300/80 -mt-1" />
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-amber-100/80 leading-relaxed max-w-lg">
                Whenever the world feels too loud and your mind tries to convince you
                that you&apos;re falling behind, pause right here. Look at our
                memories, breathe, and remember: <span className="text-rose-200 font-medium">I am always in your corner.</span>
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#memories"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-rose-400 to-amber-300 text-[#140d24] font-semibold text-sm sm:text-base shadow-[0_0_35px_rgba(253,164,175,0.4)] hover:scale-[1.03] transition"
                >
                  <span>See Our Memories</span>
                  <ArrowDown className="w-4 h-4" />
                </a>

                <button
                  onClick={trigger3DHug}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 text-amber-50 text-sm sm:text-base font-medium transition"
                >
                  <Heart className="w-4 h-4 text-rose-300 fill-rose-300" />
                  <span>Send a 3D Hug</span>
                </button>
              </div>

              <div className="mt-10 flex items-center gap-3 text-amber-100/60 font-doodle text-xl">
                <DoodleSparkles className="w-6 h-6 text-amber-300" />
                <span>Move your mouse around to play with the 3D heart &amp; jasmine stars</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3D Polaroid Memory Gallery (Her 4 Photos) */}
        <PhotoGallery3D />

        {/* Interactive Pop-a-Doubt Doodle Bubbles */}
        <AffirmationBubbles />

        {/* 3D Wax-Sealed Love Letter */}
        <LoveLetter3D onSendHug={trigger3DHug} />
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center pb-28 pt-10 px-6">
        <div className="inline-flex items-center gap-2 font-doodle text-2xl text-rose-200/90">
          <DoodleHeart className="w-6 h-6 text-rose-300" />
          <span>Made with all my love — I&apos;m never leaving your side.</span>
        </div>
      </footer>

      {/* Floating Mulla Music Player */}
      {hasStarted && (
        <MusicPlayerBar
          isPlaying={isPlaying}
          progress={progress}
          duration={duration}
          volume={volume}
          setVolume={setVolume}
          togglePlay={togglePlay}
          seek={seek}
        />
      )}
    </div>
  );
}
