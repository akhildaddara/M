import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Sparkles } from 'lucide-react';
import { DoodleHeart, DoodleJasmine, DoodleSparkles } from './DoodleArt';

export default function IntroCurtain({ visible, onEnter }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090714]/88 backdrop-blur-xl px-6"
        >
          <div className="relative max-w-lg w-full text-center p-8 sm:p-10 doodle-card bg-[#130f26]/85">
            {/* Floating Doodles */}
            <motion.div
              animate={{ y: [-6, 6, -6], rotate: [-4, 4, -4] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -top-8 -left-6 text-amber-200"
            >
              <DoodleJasmine className="w-16 h-16" />
            </motion.div>
            <motion.div
              animate={{ y: [6, -6, 6], rotate: [4, -4, 4] }}
              transition={{ duration: 4.5, repeat: Infinity }}
              className="absolute -bottom-7 -right-5 text-rose-300"
            >
              <DoodleHeart className="w-14 h-14" />
            </motion.div>
            <div className="absolute top-4 right-5 text-amber-300/80 animate-pulse">
              <DoodleSparkles className="w-9 h-9" />
            </div>

            <p className="font-doodle text-2xl text-rose-300 mb-2">
              hey love, take a deep breath...
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-amber-50 leading-tight mb-4">
              I Built a Little Universe{' '}
              <span className="italic text-rose-300">Just for You</span>
            </h1>
            <p className="text-amber-100/75 text-sm sm:text-base leading-relaxed mb-8">
              On the days when your mind tells you that you&apos;re not enough,
              step inside here. Turn your volume up — there&apos;s a little warmth waiting for you.
            </p>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={onEnter}
              className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-400 via-rose-300 to-amber-300 text-[#140d24] font-semibold text-base shadow-[0_0_40px_rgba(253,164,175,0.45)] hover:shadow-[0_0_55px_rgba(251,191,36,0.65)] transition-all"
            >
              <Music className="w-5 h-5 animate-bounce" />
              <span>Step Inside 🤍</span>
              <Sparkles className="w-4 h-4 opacity-80 group-hover:rotate-45 transition-transform" />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
