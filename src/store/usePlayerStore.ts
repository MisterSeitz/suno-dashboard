import { create } from 'zustand';

export type TaskStatus = 'PENDING' | 'TEXT_SUCCESS' | 'FIRST_SUCCESS' | 'SUCCESS' | 'CREATE_TASK_FAILED' | 'GENERATE_AUDIO_FAILED' | 'CALLBACK_EXCEPTION' | 'SENSITIVE_WORD_ERROR';

export interface SunoTrack {
    id: string;
    audioUrl: string;
    streamAudioUrl: string;
    imageUrl: string;
    prompt: string;
    modelName: string;
    title: string;
    tags: string;
    createTime: string;
    duration: number;
}

interface PlayerStore {
    taskIds: string[];
    activeTracks: SunoTrack[];
    currentTrackId: string | null;
    isPlaying: boolean;
    status: TaskStatus | null;
    addTasks: (ids: string[]) => void;
    pollTasks: () => void;
    playTrack: (id: string) => void;
    togglePlay: () => void;
    updateStore: (data: Partial<PlayerStore>) => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
    taskIds: [],
    activeTracks: [],
    currentTrackId: null,
    isPlaying: false,
    status: null,

    addTasks: (ids) => set((state) => ({
        taskIds: [...new Set([...state.taskIds, ...ids])],
        status: 'PENDING'
    })),

    updateStore: (data) => set((state) => ({ ...state, ...data })),

    playTrack: (id) => set({ currentTrackId: id, isPlaying: true }),

    togglePlay: () => set((state) => ({
        isPlaying: state.currentTrackId ? !state.isPlaying : false
    })),

    pollTasks: async () => {
        const { taskIds } = get();
        if (taskIds.length === 0) return;

        // We take the latest task added to track its progress in the UI
        const latestTask = taskIds[taskIds.length - 1];

        const poll = async () => {
            try {
                const res = await fetch(`/api/status?taskId=${latestTask}`);
                const data = await res.json();

                if (data.status) {
                    set({ status: data.status as TaskStatus });

                    if (data.status === 'SUCCESS' && data.tracks) {
                        set((state) => {
                            // Add new tracks while avoiding duplicates
                            const existingIds = new Set(state.activeTracks.map(t => t.id));
                            const newTracks = data.tracks.filter((t: SunoTrack) => !existingIds.has(t.id));
                            const updatedTracks = [...state.activeTracks, ...newTracks];
                            return {
                                activeTracks: updatedTracks,
                                currentTrackId: state.currentTrackId || updatedTracks[0]?.id
                            };
                        });
                        return; // Stop polling when SUCCESS
                    }

                    // Stop polling on failed states
                    if (data.status.includes('FAILED') || data.status.includes('ERROR') || data.status.includes('EXCEPTION')) {
                        return;
                    }
                }
            } catch (err) {
                console.error("Polling error", err);
            }

            // If still pending, poll again in 8 seconds
            setTimeout(poll, 8000);
        };

        poll();
    }
}));
