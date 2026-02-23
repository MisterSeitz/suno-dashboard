'use client';

import { useState } from 'react';
import { Music, UploadCloud } from 'lucide-react';
import SunoForm from '@/components/SunoForm';
import RemixForm from '@/components/RemixForm';
import MusicPlayer from '@/components/MusicPlayer';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'new' | 'remix'>('new');

  return (
    <main className="min-h-screen bg-dark-bg text-gray-200 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="w-full max-w-4xl space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-outfit font-bold tracking-tight text-white flex items-center justify-center gap-3">
            <Music className="w-10 h-10 text-brand-500" />
            Suno AI <span className="text-brand-500">Studio</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Create completely new tracks from scratch or upload your own audio to extend and remix into something beautiful.
          </p>
        </header>

        <div className="glass-panel rounded-2xl p-2 md:p-4 transition-all duration-300">
          <div className="flex space-x-2 bg-dark-border/50 p-1 rounded-xl mb-6">
            <button
              onClick={() => setActiveTab('new')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${activeTab === 'new'
                  ? 'bg-dark-panel text-white shadow shadow-black/50 ring-1 ring-white/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
            >
              <Music className="w-4 h-4" />
              New Song
            </button>
            <button
              onClick={() => setActiveTab('remix')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${activeTab === 'remix'
                  ? 'bg-dark-panel text-white shadow shadow-black/50 ring-1 ring-white/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
            >
              <UploadCloud className="w-4 h-4" />
              Remix Song
            </button>
          </div>

          <div className="p-2 md:p-6 min-h-[400px]">
            {activeTab === 'new' ? <SunoForm /> : <RemixForm />}
          </div>
        </div>

        <MusicPlayer />
      </div>
    </main>
  );
}
