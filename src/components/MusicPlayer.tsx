import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Synthwave Odyssey",
    artist: "AI Audio",
    // Reliable static free audio sample
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Neon Overdrive",
    artist: "Cyber Grooves",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "Future Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((e) => {
          if (e.name !== 'AbortError' && e.message !== 'The play() request was interrupted by a new load request.' && e.message !== 'The play() request was interrupted by a call to pause().') {
            console.error("Audio playback error:", e);
            setIsPlaying(false);
          }
        });
      }
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress(duration ? (current / duration) * 100 : 0);
    }
  };

  const handleTrackEnded = () => {
    handleNext();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setProgress(val);
    if (audioRef.current) {
      audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-sm">
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />
      
      <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2 self-start">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span> Now Playing
      </h3>

      <div className="w-16 h-16 rounded-lg border border-[#333] shadow-md flex items-center justify-center mb-6 relative overflow-hidden bg-gradient-to-br from-pink-600 to-purple-800">
        {isPlaying ? (
           <div className="absolute inset-0 bg-white opacity-10 animate-pulse rounded-lg" />
        ) : null}
        <span className="text-xl">🎵</span>
      </div>
      
      <div className="text-center mb-6 w-full px-2">
        <h3 className="text-sm font-bold font-sans text-white truncate max-w-full tracking-wide">
          {currentTrack.title}
        </h3>
        <p className="text-cyan-400 text-[10px] uppercase tracking-widest mt-1 opacity-80">
          {currentTrack.artist} • <span className="text-gray-500">Track 0{currentTrack.id}</span>
        </p>
      </div>

      <div className="w-full mb-6">
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={progress || 0} 
          onChange={handleSeek}
          className="w-full h-1 bg-[#222] rounded-full appearance-none cursor-pointer accent-pink-500 hover:accent-cyan-400 transition-all"
        />
      </div>
      
      <div className="flex items-center justify-between w-full px-4 mb-4 gap-6">
        <button onClick={handlePrev} className="text-gray-500 hover:text-white transition-colors">
          <SkipBack size={20} />
        </button>
        <button 
          onClick={togglePlay} 
          className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.4)]"
        >
          {isPlaying ? <Pause size={20} className="fill-current" /> : <Play size={20} className="fill-current ml-1" />}
        </button>
        <button onClick={handleNext} className="text-gray-500 hover:text-white transition-colors">
          <SkipForward size={20} />
        </button>
      </div>

      <div className="flex items-center w-full gap-3 mt-4 text-gray-500">
        <button onClick={() => setIsMuted(!isMuted)} className="hover:text-cyan-400 transition-colors">
          {isMuted || volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
        <input 
          type="range" 
          min="0" max="1" step="0.01" 
          value={isMuted ? 0 : volume} 
          onChange={(e) => {
            setVolume(Number(e.target.value));
            if (isMuted) setIsMuted(false);
          }}
          className="w-full h-1 bg-[#222] rounded-full appearance-none cursor-pointer accent-cyan-400"
        />
      </div>
    </div>
  );
}
