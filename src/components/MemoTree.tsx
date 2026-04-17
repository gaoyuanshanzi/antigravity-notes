import { ChevronRight, ChevronDown, FileText, FolderPlus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { MemoTreeNode } from '../types';
import { useMemoStore } from '../store/useMemoStore';
import { cn } from '../lib/utils';

interface MemoTreeProps {
  nodes: MemoTreeNode[];
  level?: number;
}

export function MemoTree({ nodes, level = 0 }: MemoTreeProps) {
  const { activeMemoId, setActiveMemo, addMemo, deleteMemo } = useMemoStore();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddChild = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await addMemo(id);
    setExpanded((prev) => ({ ...prev, [id]: true }));
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this memo and its children?')) {
      await deleteMemo(id);
    }
  };

  if (!nodes || nodes.length === 0) return null;

  return (
    <ul className="space-y-0.5">
      {nodes.map((node) => {
        const hasChildren = node.children && node.children.length > 0;
        const isExpanded = expanded[node.id];
        const isActive = activeMemoId === node.id;

        return (
          <li key={node.id} className="relative">
            <div
              className={cn(
                'group flex items-center py-1.5 px-2 rounded-md cursor-pointer transition-colors text-sm',
                isActive ? 'bg-[#2A2A2A] text-white' : 'text-gray-400 hover:bg-[#1E1E1E] hover:text-gray-200'
              )}
              style={{ paddingLeft: `${level * 16 + 8}px` }}
              onClick={() => setActiveMemo(node.id)}
            >
              <div 
                className={cn('mr-1 p-0.5 rounded hover:bg-[#333] transition-colors', hasChildren ? 'opacity-100' : 'opacity-0')} 
                onClick={(e) => hasChildren && toggleExpand(node.id, e)}
              >
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </div>
              
              <FileText size={14} className="mr-2 opacity-70" />
              <span className="flex-1 truncate">{node.title || 'Untitled Memo'}</span>

              <div className="opacity-0 group-hover:opacity-100 flex items-center space-x-1 ml-2 transition-opacity">
                <button
                  onClick={(e) => handleAddChild(node.id, e)}
                  className="p-1 rounded hover:bg-[#444] text-gray-400 hover:text-white transition-colors"
                  title="Add child memo"
                >
                  <FolderPlus size={14} />
                </button>
                <button
                  onClick={(e) => handleDelete(node.id, e)}
                  className="p-1 rounded hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-colors"
                  title="Delete memo"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            
            {hasChildren && isExpanded && (
              <div className="mt-0.5">
                <MemoTree nodes={node.children} level={level + 1} />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
