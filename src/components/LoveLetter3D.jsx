import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, MailOpen, Sparkles } from 'lucide-react';
import { DoodleArrow, DoodleHeart, DoodleJasmine } from './DoodleArt';

export default function LoveLetter3D({ onSendHug }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hugCount, setHugCount] = useState(0);

  const handleOpen = () => {
    setIsOpen(true);
    confetti({
      particleCount: 45,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#fda4af', '#fbbf24', '#fefce8'],
    });
  };

  const triggerHug = () => {
    setHugCount((c) => c + 1);
    onSendHug?.();
    confetti({
      particleCount: 60,
      spread: 90,
      origin: { y: 0.7 },
      colors: ['#fb7185', '#fda4af', '#fbbf24', '#fff1f2'],
    });
  };

  return (
    <section id="letter" className="relative z-10 py-24 px-6 max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <p className="font-doodle text-2xl text-amber-300 mb-1">
          just between you &amp; me
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-amber-50">
          Open When You Feel{' '}
          <span className="italic text-rose-300">Low</span>
        </h2>
      </div>

      <div className="perspective-1200">
        {!isOpen ? (
          <motion.div
            whileHover={{ scale: 1.02, rotateX: 4, rotateY: -3 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleOpen}
            className="relative cursor-pointer mx-auto max-w-xl p-10 sm:p-14 rounded-3xl bg-gradient-to-br from-[#1f1638]/95 to-[#120d24]/95 border border-rose-300/30 shadow-[0_25px_70px_-15px_rgba(253,164,175,0.28)] text-center overflow-hidden"
          >
            <div className="absolute top-4 left-5 text-amber-200/40">
              <DoodleJasmine className="w-14 h-14" />
            </div>
            <div className="absolute bottom-4 right-5 text-rose-300/40">
              <DoodleHeart className="w-12 h-12" />
            </div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.8, repeat: Infinity }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-rose-400 to-amber-300 flex items-center justify-center shadow-[0_0_35px_rgba(253,164,175,0.6)]"
            >
              <MailOpen className="w-9 h-9 text-[#140d24]" />
            </motion.div>

            <p className="font-doodle text-3xl text-amber-50 mb-2">
              Tap the Wax Seal to Read My Letter
            </p>
            <p className="text-sm text-amber-100/65">
              (Take a slow breath before you open it)
            </p>

            <div className="flex justify-center mt-4 text-amber-200/70">
              <DoodleArrow className="w-10 h-10 -rotate-90" />
            </div>
          </motion.div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 35, rotateX: -12 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative p-8 sm:p-12 rounded-3xl bg-[#fefaf2] text-slate-800 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.8)] border-2 border-amber-200/70"
            >
              <div className="flex items-center justify-between border-b border-rose-200/80 pb-4 mb-6">
                <span className="font-doodle text-2xl text-rose-500 font-bold">
                  To my favorite soul 🤍
                </span>
                <DoodleJasmine className="w-10 h-10 text-amber-600/70" />
              </div>

              <div className="space-y-4 font-serif text-lg sm:text-xl leading-relaxed text-slate-700">
                <p>Hey love,</p>
                <p>
                  I know right now your mind is being cruel to you, whispering that
                  you&apos;re an utter failure. Please don&apos;t believe a single word of it.
                </p>
                <p>
                  I&apos;ve seen your heart, your effort, your quiet strength, and the way
                  you keep showing up even when you&apos;re exhausted. A setback, a bad day,
                  or a season where things feel stuck does <strong className="text-rose-600 font-semibold">not</strong> erase
                  who you are.
                </p>
                <p>
                  You don&apos;t have to be perfect for me to love you. You don&apos;t have to win
                  every battle to be worthy. On the days you can&apos;t stand on your own,
                  lean on me — I am right here, and I am not going anywhere.
                </p>
                <p className="font-doodle text-2xl text-rose-600 pt-2">
                  Always yours, no matter what. 🤍
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-rose-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={triggerHug}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-amber-500 text-white font-medium shadow-lg hover:shadow-rose-400/40 transition"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Send Yourself a 3D Hug</span>
                  <Sparkles className="w-4 h-4" />
                </motion.button>

                {hugCount > 0 && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="font-doodle text-xl text-rose-600"
                  >
                    {hugCount === 1
                      ? '1 warm hug delivered 🤍'
                      : `${hugCount} warm hugs delivered! I'm right here 🤍`}
                  </motion.span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
