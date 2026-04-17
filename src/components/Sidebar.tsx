import { Plus, Search } from 'lucide-react';
import { useMemoStore, buildMemoTree } from '../store/useMemoStore';
import { MemoTree } from './MemoTree';

export function Sidebar() {
  const { memos, addMemo } = useMemoStore();
  const memoTree = buildMemoTree(memos, null);

  const handleAddRootMemo = async () => {
    await addMemo(null);
  };

  return (
    <div className="w-64 h-screen bg-[#111111] border-r border-[#222] flex flex-col text-gray-300 font-sans shadow-xl z-10">
      <div className="p-4 border-b border-[#222]">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-semibold text-white tracking-wide">Antigravity Notes</h1>
          <button
            onClick={handleAddRootMemo}
            className="p-1.5 rounded-md hover:bg-[#2A2A2A] text-gray-400 hover:text-white transition-colors"
            title="New root memo"
          >
            <Plus size={18} />
          </button>
        </div>
        
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-2.5 text-gray-500" />
          <input
            type="text"
            placeholder="Search memos..."
            className="w-full bg-[#1E1E1E] text-sm text-gray-200 rounded-md pl-8 pr-3 py-2 border border-[#333] focus:outline-none focus:border-[#555] focus:ring-1 focus:ring-[#555] transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-[#333] scrollbar-track-transparent">
        {memoTree.length === 0 ? (
          <div className="text-center text-sm text-gray-500 mt-10">
            <p>No memos yet.</p>
            <button 
              onClick={handleAddRootMemo}
              className="mt-2 text-[#888] hover:text-white transition-colors underline decoration-[#444] underline-offset-4"
            >
              Create one
            </button>
          </div>
        ) : (
          <MemoTree nodes={memoTree} />
        )}
      </div>
    </div>
  );
}
