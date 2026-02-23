'use client';

import { useState } from 'react';
import { Loader2, Music4 } from 'lucide-react';
import { usePlayerStore } from '@/store/usePlayerStore';

export default function SunoForm() {
    const [prompt, setPrompt] = useState('');
    const [style, setStyle] = useState('');
    const [title, setTitle] = useState('');
    const [model, setModel] = useState('V4_5ALL');
    const [instrumental, setInstrumental] = useState(false);
    const [customMode, setCustomMode] = useState(true);

    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState('');

    const { addTasks, pollTasks } = usePlayerStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsGenerating(true);

        try {
            const payload = {
                prompt,
                customMode,
                model,
                ...(instrumental ? { instrumental } : { instrumental: false }),
                ...(customMode && { style, title })
            };

            const res = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Failed to generate song');
            if (data.taskId) {
                addTasks([data.taskId]);
                pollTasks(); // Begin polling right away
                setPrompt('');
                setStyle('');
                setTitle('');
            } else {
                throw new Error('No task ID returned.');
            }
        } catch (err: any) {
            setError(err.message || 'An error occurred during generation');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Generation Mode</label>
                <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            checked={customMode}
                            onChange={() => setCustomMode(true)}
                            className="accent-brand-500"
                        />
                        <span className="text-sm">Custom Mode (Advanced)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            checked={!customMode}
                            onChange={() => setCustomMode(false)}
                            className="accent-brand-500"
                        />
                        <span className="text-sm">Simple Description</span>
                    </label>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                    {customMode ? (instrumental ? 'Optional Prompt / Vibes' : 'Lyrics') : 'Song Description'}
                </label>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    required={!customMode || (!instrumental && customMode)}
                    rows={5}
                    className="glass-input w-full resize-none"
                    placeholder={customMode
                        ? (instrumental ? "Describe the mood or leave empty..." : "Enter lyrics here...")
                        : "e.g., A calm and relaxing piano track with soft melodies"}
                />
            </div>

            {customMode && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Style / Genre</label>
                        <input
                            type="text"
                            value={style}
                            onChange={(e) => setStyle(e.target.value)}
                            required
                            className="glass-input w-full"
                            placeholder="e.g., Classical, Jazz, Upbeat Pop"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Song Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            className="glass-input w-full"
                            placeholder="e.g., Peaceful Sunrise"
                        />
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 flex flex-col justify-center border border-dark-border rounded-lg p-4 bg-dark-bg/30">
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={instrumental}
                            onChange={(e) => setInstrumental(e.target.checked)}
                            className="w-5 h-5 accent-brand-500 rounded focus:ring-brand-500"
                        />
                        <span className="font-medium text-gray-200">Instrumental Only</span>
                    </label>
                    <p className="text-xs text-gray-500 pl-8">Generate music without vocals.</p>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Suno Model</label>
                    <select
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        className="glass-input w-full bg-dark-bg/80 appearance-none"
                    >
                        <option value="V5">V5 (Superior expression)</option>
                        <option value="V4_5PLUS">V4.5+ (Richer sound)</option>
                        <option value="V4_5ALL">V4.5-All (Better structure)</option>
                        <option value="V4_5">V4.5</option>
                        <option value="V4">V4</option>
                    </select>
                </div>
            </div>

            {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={isGenerating}
                className="btn-primary w-full flex items-center justify-center gap-2 mt-4"
            >
                {isGenerating ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Queuing Generation...
                    </>
                ) : (
                    <>
                        <Music4 className="w-5 h-5" />
                        Generate Track
                    </>
                )}
            </button>
        </form>
    );
}
