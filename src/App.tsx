import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 overflow-hidden flex flex-col font-sans">
      {/* Header Section */}
      <header className="flex justify-between items-end mb-8 border-b border-[#222] pb-6">
        <div>
          <h1 className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
            NEON PULSE
          </h1>
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 opacity-80 mt-1">Synthwave x Arcade v2.4</p>
        </div>
        <div className="flex gap-12 text-right">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Current Score</p>
            <p className="text-4xl font-mono text-pink-500 drop-shadow-[0_0_8px_rgba(236,72,153,0.6)]">
              {score.toString().padStart(5, '0')}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">High Score</p>
            <p className="text-4xl font-mono text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
              {Math.max(score, 1280).toString().padStart(5, '0')}
            </p>
          </div>
        </div>
      </header>

      {/* Main Bento Grid Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-3 gap-6 flex-grow max-w-[1200px] mx-auto w-full">
        {/* Left Side: Music Player Component disguised as Bento blocks - wait, let's put it in the queue slot */}
        <div className="lg:col-span-1 lg:row-span-3 flex flex-col gap-6">
          <div className="bg-[#111] border border-[#333] rounded-2xl p-5 shadow-2xl flex-grow flex flex-col justify-center items-center">
             <MusicPlayer />
          </div>
        </div>

        {/* Snake Arena (Center) */}
        <div className="lg:col-span-2 lg:row-span-2 bg-black border-2 border-[#222] rounded-3xl relative overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
          <div className="relative z-10 scale-90 sm:scale-100">
            <SnakeGame onScoreChange={setScore} />
          </div>
        </div>

        {/* Game Stats / Visualizer Placeholder (Right) */}
        <div className="lg:col-span-1 lg:row-span-1 bg-[#111] border border-[#333] rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Visualizer</h3>
            <div className="flex items-end gap-1 h-12">
              <div className="flex-1 bg-cyan-500 h-[20%] animate-pulse hover:h-[40%] transition-all"></div>
              <div className="flex-1 bg-cyan-500 h-[60%] animate-pulse hover:h-[80%] transition-all" style={{ animationDelay: '0.1s' }}></div>
              <div className="flex-1 bg-pink-500 h-[90%] animate-pulse hover:h-[100%] transition-all" style={{ animationDelay: '0.2s' }}></div>
              <div className="flex-1 bg-cyan-500 h-[40%] animate-pulse hover:h-[70%] transition-all" style={{ animationDelay: '0.3s' }}></div>
              <div className="flex-1 bg-cyan-500 h-[75%] animate-pulse hover:h-[50%] transition-all" style={{ animationDelay: '0.4s' }}></div>
              <div className="flex-1 bg-pink-500 h-[55%] animate-pulse hover:h-[90%] transition-all" style={{ animationDelay: '0.5s' }}></div>
              <div className="flex-1 bg-cyan-500 h-[30%] animate-pulse hover:h-[60%] transition-all" style={{ animationDelay: '0.6s' }}></div>
            </div>
          </div>
          <div className="text-xs font-mono text-gray-500 text-center uppercase tracking-tighter mt-4">
            BPM: 128 / KEY: Dm
          </div>
        </div>

        {/* Mini Stats (Right Bottom) */}
        <div className="lg:col-span-1 lg:row-span-1 bg-[#111] border border-[#333] rounded-2xl p-5 flex">
           <div className="w-full">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Achievements</h3>
            <ul className="space-y-3">
              <li className="text-[11px] flex items-center gap-2 text-gray-400 font-mono">
                <div className="w-3 h-3 rounded bg-pink-600/30 border border-pink-500"></div> Speed Demon I
              </li>
              <li className="text-[11px] flex items-center gap-2 text-white font-mono">
                <div className="w-3 h-3 rounded bg-cyan-400 shadow-[0_0_5px_#22d3ee]"></div> First 1k Score
              </li>
              <li className={`text-[11px] flex items-center gap-2 font-mono ${score >= 500 ? 'text-white' : 'text-gray-400'}`}>
                <div className={`w-3 h-3 rounded ${score >= 500 ? 'bg-cyan-400 shadow-[0_0_5px_#22d3ee]' : 'bg-[#222] border border-[#333]'}`}></div> Survivor
              </li>
            </ul>
          </div>
        </div>

        {/* Controls Hint / Bottom Span for center and right */}
        <div className="lg:col-span-3 lg:row-span-1 bg-[#111] border-t-2 border-pink-500/20 rounded-2xl flex items-center justify-center p-8 text-center text-gray-400 font-mono gap-10">
            <div className="flex flex-col items-center gap-2">
               <span className="text-pink-500 text-2xl font-bold bg-[#1a1a1a] p-3 rounded-xl border border-[#333]">[W/A/S/D]</span>
               <span className="uppercase text-xs tracking-widest mt-2">Move Snake</span>
            </div>
            <div className="w-px h-16 bg-[#333]"></div>
            <div className="flex flex-col items-center gap-2">
               <span className="text-cyan-400 text-2xl font-bold bg-[#1a1a1a] p-3 rounded-xl border border-[#333]">[SPACE]</span>
               <span className="uppercase text-xs tracking-widest mt-2">Start / Restart</span>
            </div>
        </div>
      </div>
    </div>
  );
}
