'use client';

import { useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Loader2, Music } from 'lucide-react';
import { usePlayerStore } from '@/store/usePlayerStore';

export default function MusicPlayer() {
    const {
        activeTracks,
        currentTrackId,
        isPlaying,
        status,
        togglePlay,
        playTrack,
        updateStore
    } = usePlayerStore();

    const audioRef = useRef<HTMLAudioElement | null>(null);

    const currentTrack = activeTracks.find(t => t.id === currentTrackId) || null;

    useEffect(() => {
        if (!audioRef.current) return;

        if (isPlaying && currentTrack) {
            // Ensure audio src is updated and play
            if (audioRef.current.src !== currentTrack.audioUrl) {
                audioRef.current.src = currentTrack.audioUrl;
            }
            setActiveAudioPlay();
        } else {
            audioRef.current.pause();
        }
    }, [isPlaying, currentTrackId, currentTrack]);

    const setActiveAudioPlay = () => {
        const playPromise = audioRef.current?.play();
        if (playPromise !== undefined) {
            playPromise.catch(err => {
                console.error("Audio playback prevented:", err);
                updateStore({ isPlaying: false });
            });
        }
    };

    const handleNext = () => {
        if (!currentTrackId || activeTracks.length <= 1) return;
        const currentIndex = activeTracks.findIndex(t => t.id === currentTrackId);
        const nextIndex = (currentIndex + 1) % activeTracks.length;
        playTrack(activeTracks[nextIndex].id);
    };

    const handlePrev = () => {
        if (!currentTrackId || activeTracks.length <= 1) return;
        const currentIndex = activeTracks.findIndex(t => t.id === currentTrackId);
        const prevIndex = (currentIndex - 1 + activeTracks.length) % activeTracks.length;
        playTrack(activeTracks[prevIndex].id);
    };

    // Only show the player if there are tasks running or tracks available
    if (activeTracks.length === 0 && !status) return null;

    const isPending = status === 'PENDING' || status === 'FIRST_SUCCESS' || status === 'TEXT_SUCCESS';
    const hasError = status?.includes('FAILED') || status?.includes('ERROR') || status?.includes('EXCEPTION');

    return (
        <div className="fixed bottom-0 left-0 right-0 glass-panel border-t border-dark-border/80 px-4 py-3 md:px-8 md:py-4 z-50 transform transition-transform duration-500 translate-y-0">
            <audio ref={audioRef} onEnded={handleNext} />

            <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
                {/* Track Info */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-md bg-dark-bg/50 border border-dark-border overflow-hidden flex-shrink-0 relative group">
                        {currentTrack?.imageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={currentTrack.imageUrl}
                                alt="Cover"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-brand-500/50">
                                <Music className="w-6 h-6 md:w-8 md:h-8" />
                            </div>
                        )}
                        {isPending && (
                            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center backdrop-blur-sm">
                                <Loader2 className="w-5 h-5 animate-spin text-brand-400" />
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col truncate">
                        <h3 className="text-white font-medium truncate">
                            {currentTrack ? currentTrack.title : (isPending ? 'Generating Track...' : (hasError ? 'Generation Failed' : 'Ready'))}
                        </h3>
                        <p className="text-sm text-gray-400 truncate">
                            {currentTrack ? currentTrack.tags || currentTrack.modelName : (status ? `Status: ${status.replace(/_/g, ' ')}` : 'Waiting...')}
                        </p>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-3 md:gap-6 flex-1">
                    <button
                        onClick={handlePrev}
                        disabled={activeTracks.length <= 1}
                        className="text-gray-400 hover:text-white transition-colors disabled:opacity-30 disabled:hover:text-gray-400"
                    >
                        <SkipBack className="w-5 h-5 md:w-6 md:h-6 fill-current" />
                    </button>

                    <button
                        onClick={togglePlay}
                        disabled={!currentTrack && !isPending}
                        className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full transition-all ${!currentTrack ? 'bg-dark-border text-gray-500 cursor-not-allowed' : 'bg-brand-500 hover:bg-brand-400 text-white hover:scale-105 active:scale-95 shadow-lg shadow-brand-500/20'
                            }`}
                    >
                        {isPending && !currentTrack ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : isPlaying ? (
                            <Pause className="w-5 h-5 md:w-6 md:h-6 fill-current" />
                        ) : (
                            <Play className="w-5 h-5 md:w-6 md:h-6 fill-current translate-x-0.5" />
                        )}
                    </button>

                    <button
                        onClick={handleNext}
                        disabled={activeTracks.length <= 1}
                        className="text-gray-400 hover:text-white transition-colors disabled:opacity-30 disabled:hover:text-gray-400"
                    >
                        <SkipForward className="w-5 h-5 md:w-6 md:h-6 fill-current" />
                    </button>
                </div>

                {/* Extra controls (Volume, etc) */}
                <div className="flex items-center justify-end gap-4 flex-1 hidden md:flex">
                    <Volume2 className="w-5 h-5 text-gray-400" />
                    <div className="w-24 h-1.5 bg-dark-border rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500 w-2/3 rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
