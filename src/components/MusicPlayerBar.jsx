import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, Disc3 } from 'lucide-react';

function formatTime(sec) {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function MusicPlayerBar({
  isPlaying,
  progress,
  duration,
  volume,
  setVolume,
  togglePlay,
  seek,
}) {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[370px] z-40 rounded-2xl bg-[#140f29]/85 backdrop-blur-xl border border-rose-300/25 p-3.5 shadow-[0_15px_45px_rgba(0,0,0,0.7)]"
    >
      <div className="flex items-center gap-3.5">
        {/* Spinning Vinyl Disc */}
        <div className="relative shrink-0">
          <div
            className={`w-12 h-12 rounded-full bg-gradient-to-tr from-rose-400 via-amber-300 to-rose-200 p-[2px] ${
              isPlaying ? 'animate-spin-slow' : ''
            }`}
          >
            <div className="w-full h-full rounded-full bg-[#120d24] flex items-center justify-center">
              <Disc3 className="w-6 h-6 text-amber-200" />
            </div>
          </div>
          {isPlaying && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-400" />
            </span>
          )}
        </div>

        {/* Song Info & Scrubber */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="truncate">
              <p className="font-doodle text-xl text-amber-50 truncate">
                A little melody for you 🤍
              </p>
            </div>

            <button
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              className="w-9 h-9 rounded-full bg-gradient-to-r from-rose-400 to-amber-300 text-[#120d24] flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 transition"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-2 flex items-center gap-2">
            <input
              type="range"
              min="0"
              max="1"
              step="0.002"
              value={progress || 0}
              onChange={(e) => seek(parseFloat(e.target.value))}
              aria-label="Music progress"
              className="w-full h-1 bg-white/15 rounded-lg appearance-none cursor-pointer accent-rose-300"
            />
          </div>
        </div>
      </div>

      {/* Volume + Equalizer Doodles */}
      <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-end gap-1 h-3.5">
          {[0.4, 0.9, 0.6, 1, 0.5].map((h, i) => (
            <motion.span
              key={i}
              animate={
                isPlaying
                  ? { height: ['25%', `${h * 100}%`, '35%'] }
                  : { height: '25%' }
              }
              transition={{
                duration: 0.55 + i * 0.1,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              className="w-1 rounded-full bg-gradient-to-t from-rose-400 to-amber-300"
            />
          ))}
          <span className="ml-1.5 font-doodle text-sm text-amber-100/75">
            playing for you
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <Volume2 className="w-3.5 h-3.5 text-amber-200/70" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            aria-label="Volume"
            className="w-16 h-1 bg-white/15 rounded-lg appearance-none cursor-pointer accent-amber-300"
          />
        </div>
      </div>
    </motion.div>
  );
}
