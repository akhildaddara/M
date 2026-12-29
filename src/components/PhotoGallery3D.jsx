import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { DoodleHeart, DoodleSparkles, DoodleUnderline } from './DoodleArt';

const BASE = import.meta.env.BASE_URL;

const MEMORIES = [
  {
    src: `${BASE}photos/photo1.jpeg`,
    title: 'Peace Next to You',
    caption: 'Even when the whole world feels too heavy, lying right next to you feels like home.',
    tag: 'my safe place',
    rotate: '-3deg',
    tapeColor: 'bg-rose-300/70',
  },
  {
    src: `${BASE}photos/photo2.jpeg`,
    title: 'My Shoulder Is Always Yours',
    caption: 'No matter how bumpy the ride gets, you will always have my shoulder to rest your head on.',
    tag: 'always on your team',
    rotate: '2.5deg',
    tapeColor: 'bg-amber-300/70',
  },
  {
    src: `${BASE}photos/photo3.jpeg`,
    title: 'You Are Pure Light',
    caption: 'Look at yourself through my eyes for one second — you have no idea how much warmth you bring into my life.',
    tag: 'my favorite person',
    rotate: '-2deg',
    tapeColor: 'bg-emerald-300/60',
  },
  {
    src: `${BASE}photos/photo4.jpeg`,
    title: 'Never Letting Go',
    caption: 'On the days you doubt yourself the most, remember I am holding you this tight and cheering for you.',
    tag: 'forever & always',
    rotate: '3deg',
    tapeColor: 'bg-rose-200/70',
  },
];

function PolaroidCard3D({ memory, index, onSelect }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 16, y: px * 16 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      className="perspective-1200"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        onClick={() => onSelect(index)}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
        }}
        whileHover={{ scale: 1.04, zIndex: 20 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        style={{ rotate: memory.rotate }}
        className="relative cursor-pointer bg-[#fdfbf7] text-slate-900 p-3.5 pb-6 rounded-md polaroid-shadow preserve-3d group"
      >
        {/* Washi Tape Doodle */}
        <div
          className={`absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 ${memory.tapeColor} backdrop-blur-sm -rotate-2 shadow-sm`}
        />

        {/* Photo */}
        <div className="relative overflow-hidden rounded-sm aspect-[3/4] bg-slate-200">
          <img
            src={memory.src}
            alt={memory.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
            <span className="text-xs text-white/95 font-medium tracking-wide bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full">
              Tap to open memory ✦
            </span>
          </div>
        </div>

        {/* Handwritten Doodle Caption */}
        <div className="mt-3.5 px-1 text-center">
          <p className="font-doodle text-2xl font-bold text-slate-800 leading-snug">
            {memory.title}
          </p>
          <p className="font-doodle text-lg text-slate-600 leading-tight mt-1">
            &ldquo;{memory.caption}&rdquo;
          </p>
          <span className="inline-flex items-center gap-1 mt-2 text-xs font-medium uppercase tracking-widest text-rose-500">
            <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
            {memory.tag}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PhotoGallery3D() {
  const [selectedIdx, setSelectedIdx] = useState(null);

  const prev = () =>
    setSelectedIdx((i) => (i === 0 ? MEMORIES.length - 1 : i - 1));
  const next = () =>
    setSelectedIdx((i) => (i === MEMORIES.length - 1 ? 0 : i + 1));

  return (
    <section id="memories" className="relative z-10 py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-14 relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-400/10 border border-rose-300/25 text-rose-200 text-xs uppercase tracking-[0.2em] mb-4">
          <DoodleSparkles className="w-4 h-4 text-amber-300" />
          <span>Our Little Polaroid Wall</span>
        </div>

        <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-amber-50">
          Moments Where You Were{' '}
          <span className="italic text-rose-300">Everything</span>
        </h2>
        <div className="flex justify-center mt-2">
          <DoodleUnderline className="w-56 text-amber-300/80" />
        </div>
        <p className="mt-4 text-amber-100/70 max-w-xl mx-auto text-sm sm:text-base">
          Move your cursor over each photo to tilt it in 3D, or tap any frame to read the note behind it.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-7 items-start">
        {MEMORIES.map((memory, idx) => (
          <PolaroidCard3D
            key={memory.src}
            memory={memory}
            index={idx}
            onSelect={setSelectedIdx}
          />
        ))}
      </div>

      {/* 3D Memory Lightbox */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.86, rotateX: 12, opacity: 0 }}
              animate={{ scale: 1, rotateX: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 240, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-[#fdfbf7] text-slate-900 p-4 pb-7 rounded-lg shadow-2xl"
            >
              <button
                onClick={() => setSelectedIdx(null)}
                aria-label="Close memory"
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-rose-400 text-white flex items-center justify-center shadow-lg hover:bg-rose-500 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-hidden rounded aspect-[3/4] bg-slate-200">
                <img
                  src={MEMORIES[selectedIdx].src}
                  alt={MEMORIES[selectedIdx].title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-4 text-center px-2">
                <div className="flex items-center justify-center gap-2">
                  <DoodleHeart className="w-6 h-6 text-rose-400" />
                  <h3 className="font-doodle text-3xl font-bold text-slate-800">
                    {MEMORIES[selectedIdx].title}
                  </h3>
                </div>
                <p className="font-doodle text-xl text-slate-600 mt-1">
                  {MEMORIES[selectedIdx].caption}
                </p>
              </div>

              <div className="flex justify-between items-center mt-5 px-2">
                <button
                  onClick={prev}
                  className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-rose-500 transition"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <span className="text-xs text-slate-400 font-medium">
                  {selectedIdx + 1} / {MEMORIES.length}
                </span>
                <button
                  onClick={next}
                  className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-rose-500 transition"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
