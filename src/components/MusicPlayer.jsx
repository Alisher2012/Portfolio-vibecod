import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  VolumeX, 
  Music,
  X,
  ChevronUp,
  ChevronDown,
  ListMusic
} from 'lucide-react';
import { musicData } from '../data';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const audioRef = useRef(null);
  const currentTrack = musicData[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(err => console.log("Playback failed:", err));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
    setDuration(audioRef.current.duration);
  };

  const handleProgressChange = (e) => {
    const time = parseFloat(e.target.value);
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % musicData.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + musicData.length) % musicData.length);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-80 bg-white/10 dark:bg-black/40 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl p-6 shadow-2xl overflow-hidden"
          >
            {/* Track Info */}
            <div className="flex flex-col items-center mb-6 text-center">
              <motion.div 
                key={currentTrack.cover}
                initial={{ rotate: -10, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                className="w-32 h-32 rounded-2xl overflow-hidden mb-4 shadow-lg ring-4 ring-white/10"
              >
                <img 
                  src={currentTrack.cover} 
                  alt={currentTrack.title} 
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <h3 className="text-white font-bold text-lg leading-tight mb-1">{currentTrack.title}</h3>
              <p className="text-white/60 text-sm">{currentTrack.artist}</p>
            </div>

            {/* Controls */}
            <div className="space-y-4">
              {/* Progress Bar */}
              <div className="space-y-1">
                <input
                  type="range"
                  min="0"
                  max={duration || 0}
                  value={currentTime}
                  onChange={handleProgressChange}
                  className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <div className="flex justify-between text-[10px] text-white/40">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Playback Controls */}
              <div className="flex items-center justify-center gap-6">
                <button onClick={prevTrack} className="text-white/70 hover:text-white transition-colors">
                  <SkipBack size={24} />
                </button>
                <button 
                  onClick={togglePlay}
                  className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-xl"
                >
                  {isPlaying ? <Pause size={28} fill="black" /> : <Play size={28} fill="black" className="ml-1" />}
                </button>
                <button onClick={nextTrack} className="text-white/70 hover:text-white transition-colors">
                  <SkipForward size={24} />
                </button>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2 group">
                  <button onClick={() => setIsMuted(!isMuted)} className="text-white/60 hover:text-white transition-colors">
                    {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="w-16 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
                <button 
                  onClick={() => setShowPlaylist(!showPlaylist)}
                  className={`text-white/60 hover:text-white transition-colors ${showPlaylist ? 'text-blue-400' : ''}`}
                >
                  <ListMusic size={18} />
                </button>
              </div>
            </div>

            {/* Playlist Drawer */}
            <AnimatePresence>
              {showPlaylist && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-4 border-t border-white/10 pt-4 overflow-hidden"
                >
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                    {musicData.map((track, index) => (
                      <button
                        key={track.id}
                        onClick={() => setCurrentTrackIndex(index)}
                        className={`w-full flex items-center gap-3 p-2 rounded-xl transition-colors ${
                          index === currentTrackIndex ? 'bg-white/20' : 'hover:bg-white/5'
                        }`}
                      >
                        <img src={track.cover} className="w-8 h-8 rounded-md" alt="" />
                        <div className="text-left overflow-hidden">
                          <p className="text-white text-xs font-medium truncate">{track.title}</p>
                          <p className="text-white/40 text-[10px] truncate">{track.artist}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/20 text-white relative"
      >
        {isExpanded ? <ChevronDown size={28} /> : <Music size={28} />}
        
        {/* Visualizer animation when playing */}
        {isPlaying && (
          <div className="absolute -inset-1 rounded-full border-2 border-blue-400/50 animate-ping pointer-events-none" />
        )}
      </motion.button>

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
    </div>
  );
};

export default MusicPlayer;
