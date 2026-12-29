import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles } from 'lucide-react';
import { DoodleCloudHug, DoodleSparkles } from './DoodleArt';

const REMINDERS = [
  {
    doubt: '"I feel like an utter failure..."',
    truth: 'A hard chapter does NOT make you a failure. You are growing, learning, and still standing — and I am so proud of you.',
    emoji: '🤍',
  },
  {
    doubt: '"Everyone else has it figured out."',
    truth: 'Nobody has it all figured out. Your pace is your own, and you don’t have to race anyone to be worthy of love and rest.',
    emoji: '🌙',
  },
  {
    doubt: '"I’m a burden when I’m sad."',
    truth: 'Never. Not once. Give me half of whatever is hurting you — I want to carry it with you, not watch you carry it alone.',
    emoji: '🫶',
  },
  {
    doubt: '"I’m not good enough."',
    truth: 'You are more than enough — on your productive days, on your messy days, and especially on the days you just need to breathe.',
    emoji: '🌼',
  },
  {
    doubt: '"What if things don’t work out?"',
    truth: 'Even if the whole plan falls apart, I’m still right here holding your hand. We’ll figure out the next step together.',
    emoji: '✨',
  },
  {
    doubt: '"I’m just too tired to keep trying."',
    truth: 'Then rest, love. Put your head down tonight. Let me hold the world steady while you catch your breath.',
    emoji: '☁️',
  },
];

export default function AffirmationBubbles() {
  const [popped, setPopped] = useState({});

  const popBubble = (idx, e) => {
    if (popped[idx]) return;
    setPopped((prev) => ({ ...prev, [idx]: true }));

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 38,
      spread: 65,
      origin: { x, y },
      colors: ['#fda4af', '#fbbf24', '#fefce8', '#f472b6'],
      disableForReducedMotion: true,
    });
  };

  const resetAll = () => setPopped({});
  const poppedCount = Object.values(popped).filter(Boolean).length;

  return (
    <section id="reminders" className="relative z-10 py-24 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-14">
        <div className="flex justify-center mb-3">
          <DoodleCloudHug className="w-20 h-16 text-amber-100 animate-float-slow" />
        </div>
        <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-amber-50">
          Pop a Doubt,{' '}
          <span className="italic text-amber-300">Keep a Truth</span>
        </h2>
        <p className="mt-3 text-amber-100/70 max-w-lg mx-auto text-sm sm:text-base">
          Whenever those heavy thoughts show up, tap each bubble to pop it and reveal what&apos;s actually true about you.
        </p>

        {poppedCount > 0 && (
          <button
            onClick={resetAll}
            className="mt-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-white/10 hover:bg-white/15 border border-white/15 text-amber-100 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset bubbles ({poppedCount}/{REMINDERS.length} popped)
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {REMINDERS.map((item, idx) => {
          const isPopped = Boolean(popped[idx]);
          return (
            <motion.div
              key={idx}
              layout
              whileHover={!isPopped ? { scale: 1.03, y: -4 } : {}}
              whileTap={!isPopped ? { scale: 0.96 } : {}}
              onClick={(e) => popBubble(idx, e)}
              className={`relative p-6 rounded-3xl transition-all duration-500 cursor-pointer min-h-[190px] flex flex-col justify-center ${
                isPopped
                  ? 'bg-gradient-to-br from-rose-500/20 via-[#1b1334]/90 to-amber-400/15 border border-rose-300/40 shadow-[0_0_35px_rgba(253,164,175,0.2)] cursor-default'
                  : 'doodle-border bg-[#130f26]/70 backdrop-blur-md hover:border-amber-300/60'
              }`}
            >
              {!isPopped ? (
                <div className="text-center space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-rose-300/80">
                    <Sparkles className="w-3.5 h-3.5" />
                    Tap to pop this lie
                  </div>
                  <p className="font-doodle text-2xl text-amber-100/90 leading-snug">
                    {item.doubt}
                  </p>
                </div>
              ) : (
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="text-left space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{item.emoji}</span>
                    <DoodleSparkles className="w-6 h-6 text-amber-300/80" />
                  </div>
                  <p className="text-amber-50/95 text-sm sm:text-base leading-relaxed font-normal">
                    {item.truth}
                  </p>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
