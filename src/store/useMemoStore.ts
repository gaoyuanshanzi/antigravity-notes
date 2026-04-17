import { create } from 'zustand';
import { Memo, MemoSettings, MemoTreeNode } from '../types';
import { supabase } from '../lib/supabase';

interface MemoState {
  memos: Memo[];
  activeMemoId: string | null;
  syncStatus: 'idle' | 'saving' | 'saved' | 'error';
  fetchMemos: () => Promise<void>;
  setActiveMemo: (id: string | null) => void;
  addMemo: (parentId: string | null) => Promise<string | null>;
  updateMemoContent: (id: string, title: string, content: string) => Promise<void>;
  updateMemoSettings: (id: string, settings: Partial<MemoSettings>) => Promise<void>;
  deleteMemo: (id: string) => Promise<void>;
}

const defaultSettings: MemoSettings = {
  fontFamily: 'var(--font-inter)',
  fontSize: 16,
  lineHeight: 1.5,
  letterSpacing: 0,
};

export const useMemoStore = create<MemoState>((set, get) => ({
  memos: [],
  activeMemoId: null,
  syncStatus: 'idle',

  fetchMemos: async () => {
    try {
      const { data, error } = await supabase
        .from('memos')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      set({ memos: data as Memo[] });
    } catch (error) {
      console.error('Error fetching memos:', error);
      set({ syncStatus: 'error' });
    }
  },

  setActiveMemo: (id) => set({ activeMemoId: id }),

  addMemo: async (parentId) => {
    set({ syncStatus: 'saving' });
    try {
      const newMemo = {
        parent_id: parentId,
        title: 'Untitled Memo',
        content: '',
        settings: defaultSettings,
      };

      const { data, error } = await supabase
        .from('memos')
        .insert([newMemo])
        .select()
        .single();

      if (error) throw error;

      set((state) => ({
        memos: [data as Memo, ...state.memos],
        activeMemoId: data.id,
        syncStatus: 'saved',
      }));

      setTimeout(() => set({ syncStatus: 'idle' }), 2000);
      return data.id;
    } catch (error) {
      console.error('Error adding memo:', error);
      set({ syncStatus: 'error' });
      return null;
    }
  },

  updateMemoContent: async (id, title, content) => {
    set({ syncStatus: 'saving' });
    
    // Optimistic update
    set((state) => ({
      memos: state.memos.map((m) =>
        m.id === id ? { ...m, title, content, updated_at: new Date().toISOString() } : m
      ),
    }));

    try {
      const { error } = await supabase
        .from('memos')
        .update({ title, content, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      set({ syncStatus: 'saved' });
      setTimeout(() => set({ syncStatus: 'idle' }), 2000);
    } catch (error) {
      console.error('Error updating memo:', error);
      set({ syncStatus: 'error' });
    }
  },

  updateMemoSettings: async (id, partialSettings) => {
    set({ syncStatus: 'saving' });
    
    const memo = get().memos.find(m => m.id === id);
    if (!memo) return;

    const newSettings = { ...memo.settings, ...partialSettings };

    // Optimistic update
    set((state) => ({
      memos: state.memos.map((m) =>
        m.id === id ? { ...m, settings: newSettings } : m
      ),
    }));

    try {
      const { error } = await supabase
        .from('memos')
        .update({ settings: newSettings })
        .eq('id', id);

      if (error) throw error;
      set({ syncStatus: 'saved' });
      setTimeout(() => set({ syncStatus: 'idle' }), 2000);
    } catch (error) {
      console.error('Error updating settings:', error);
      set({ syncStatus: 'error' });
    }
  },

  deleteMemo: async (id) => {
    set({ syncStatus: 'saving' });
    
    // Optimistic update
    set((state) => ({
      memos: state.memos.filter((m) => m.id !== id && m.parent_id !== id),
      activeMemoId: state.activeMemoId === id ? null : state.activeMemoId,
    }));

    try {
      const { error } = await supabase
        .from('memos')
        .delete()
        .eq('id', id);

      if (error) throw error;
      set({ syncStatus: 'saved' });
      setTimeout(() => set({ syncStatus: 'idle' }), 2000);
    } catch (error) {
      console.error('Error deleting memo:', error);
      set({ syncStatus: 'error' });
      // In a real app, we might want to revert the optimistic update here on error
    }
  },
}));

// Helper to build tree
export const buildMemoTree = (memos: Memo[], parentId: string | null = null): MemoTreeNode[] => {
  return memos
    .filter((memo) => memo.parent_id === parentId)
    .map((memo) => ({
      ...memo,
      children: buildMemoTree(memos, memo.id),
    }));
};
