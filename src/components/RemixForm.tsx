'use client';

import { useState } from 'react';
import { Loader2, Sparkles, Upload } from 'lucide-react';
import { usePlayerStore } from '@/store/usePlayerStore';
import { supabase } from '@/lib/supabase';

export default function RemixForm() {
    const [file, setFile] = useState<File | null>(null);
    const [prompt, setPrompt] = useState('');
    const [style, setStyle] = useState('');
    const [title, setTitle] = useState('');
    const [continueAt, setContinueAt] = useState<number>(30);
    const [model, setModel] = useState('V5_5'); // Default to V5_5
    const [actionType, setActionType] = useState<'extend' | 'cover'>('extend');
    const [instrumental, setInstrumental] = useState(false);

    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState('');

    const { addTasks, pollTasks } = usePlayerStore();

    // Limits Config
    const getLimits = (modelId: string) => {
        return {
            prompt: modelId === 'V4' ? 3000 : 5000,
            style: modelId === 'V4' ? 200 : 1000,
            title: (modelId === 'V4' || modelId === 'V4_5ALL') ? 80 : 100
        };
    };

    const limits = getLimits(model);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) {
            setError('Please select an audio file to remix.');
            return;
        }

        setError('');

        // Client-side validation
        if (!style.trim()) return setError('Style is required');
        if (!title.trim()) return setError('Title is required');
        if (!instrumental && !prompt.trim()) return setError('Lyrics are required when not in Instrumental mode');
        
        if (prompt.length > limits.prompt) return setError(`Prompt exceeds limit of ${limits.prompt} characters`);
        if (style.length > limits.style) return setError(`Style exceeds limit of ${limits.style} characters`);
        if (title.length > limits.title) return setError(`Title exceeds limit of ${limits.title} characters`);

        setIsUploading(true);

        try {
            // 1. Upload to Supabase Storage manually in the browser, or send to our /api/remix route.
            // We'll send it via FormData to /api/remix and let the server upload it to keep the DB logic secluded.
            const formData = new FormData();
            formData.append('file', file);
            formData.append('prompt', prompt);
            formData.append('style', style);
            formData.append('title', title);
            formData.append('actionType', actionType);
            formData.append('instrumental', instrumental.toString());

            if (actionType === 'extend') {
                formData.append('continueAt', continueAt.toString());
            }
            formData.append('model', model);

            const res = await fetch('/api/remix', {
                method: 'POST',
                body: formData,
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Failed to remix song');

            if (data.taskId) {
                addTasks([data.taskId]);
                pollTasks();
                setFile(null);
                setPrompt('');
                setStyle('');
                setTitle('');
            } else {
                throw new Error('No task ID returned.');
            }
        } catch (err: any) {
            setError(err.message || 'An error occurred during upload/generation');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="border-2 border-dashed border-dark-border hover:border-brand-500/50 transition-colors bg-dark-bg/50 rounded-xl p-8 text-center relative group">
                <input
                    type="file"
                    accept="audio/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="flex flex-col items-center justify-center space-y-3 pointer-events-none">
                    <div className="w-12 h-12 bg-brand-500/20 text-brand-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Upload className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-gray-200 font-medium">
                            {file ? file.name : 'Click to upload audio or drag and drop'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">MP3, WAV up to 8 min (1 min for V4.5-All)</p>
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Action</label>
                <div className="flex bg-dark-bg/50 rounded-lg p-1 border border-dark-border">
                    <button
                        type="button"
                        onClick={() => setActionType('extend')}
                        className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${actionType === 'extend' ? 'bg-brand-500 text-white shadow' : 'text-gray-400 hover:text-white'}`}
                    >
                        Extend Song
                    </button>
                    <button
                        type="button"
                        onClick={() => setActionType('cover')}
                        className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${actionType === 'cover' ? 'bg-brand-500 text-white shadow' : 'text-gray-400 hover:text-white'}`}
                    >
                        Cover Song
                    </button>
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-gray-300">
                        {instrumental ? 'Prompt / Direction' : 'Lyrics'}
                    </label>
                    <span className={`text-[10px] ${prompt.length > limits.prompt ? 'text-red-400' : 'text-gray-500'}`}>
                        {prompt.length} / {limits.prompt}
                    </span>
                </div>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    required={!instrumental}
                    rows={3}
                    className="glass-input w-full resize-none"
                    placeholder={!instrumental ? "Enter your lyrics here..." : (actionType === 'extend' ? "Describe how to extend the music..." : "Describe the new style/vibe for the cover...")}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-gray-300">Style</label>
                        <span className={`text-[10px] ${style.length > limits.style ? 'text-red-400' : 'text-gray-500'}`}>
                            {style.length} / {limits.style}
                        </span>
                    </div>
                    <input
                        type="text"
                        value={style}
                        onChange={(e) => setStyle(e.target.value)}
                        required
                        className="glass-input w-full"
                        placeholder="e.g., Lofi Hip Hop"
                    />
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-gray-300">Title</label>
                        <span className={`text-[10px] ${title.length > limits.title ? 'text-red-400' : 'text-gray-500'}`}>
                            {title.length} / {limits.title}
                        </span>
                    </div>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="glass-input w-full"
                        placeholder="e.g., Midnight Lofi Extended"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {actionType === 'extend' && (
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Continue At (Seconds)</label>
                        <input
                            type="number"
                            min={1}
                            value={continueAt}
                            onChange={(e) => setContinueAt(Number(e.target.value))}
                            required
                            className="glass-input w-full"
                        />
                    </div>
                )}

                <div className={`space-y-2 ${actionType === 'cover' ? 'col-span-1 md:col-span-2' : ''}`}>
                    <label className="text-sm font-medium text-gray-300">Suno Model</label>
                    <select
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        className="glass-input w-full bg-dark-bg/80 appearance-none"
                    >
                        <option value="V5_5">V5.5 (Newest & Best)</option>
                        <option value="V5">V5 (Superior expression)</option>
                        <option value="V4_5PLUS">V4.5+ (Richer sound)</option>
                        <option value="V4_5ALL">V4.5-All (Max 1 min upload)</option>
                        <option value="V4_5">V4.5</option>
                        <option value="V4">V4</option>
                    </select>
                </div>
            </div>

            <div className="flex items-center gap-3 bg-dark-bg/50 border border-dark-border p-4 rounded-lg">
                <input
                    type="checkbox"
                    id="instrumental"
                    checked={instrumental}
                    onChange={(e) => setInstrumental(e.target.checked)}
                    className="w-5 h-5 text-brand-500 bg-dark-bg border-dark-border rounded focus:ring-brand-500 focus:ring-offset-dark-bg cursor-pointer"
                />
                <div className="flex flex-col">
                    <label htmlFor="instrumental" className="text-sm font-medium text-white select-none cursor-pointer">
                        Instrumental Only
                    </label>
                    <p className="text-xs text-gray-400">Generate without vocals / lyrics</p>
                </div>
            </div>

            {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={isUploading || !file}
                className="btn-primary w-full flex items-center justify-center gap-2 mt-4"
            >
                {isUploading ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Uploading & Extending...
                    </>
                ) : (
                    <>
                        <Sparkles className="w-5 h-5" />
                        Remix & Extend Track
                    </>
                )}
            </button>
        </form>

    );
}
