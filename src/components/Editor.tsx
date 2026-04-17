import { useEffect, useState, useRef } from 'react';
import { useMemoStore } from '../store/useMemoStore';
import { FloatingMenu } from './FloatingMenu';

export function Editor() {
  const { memos, activeMemoId, updateMemoContent, updateMemoSettings } = useMemoStore();
  
  const activeMemo = memos.find((m) => m.id === activeMemoId);
  const [title, setTitle] = useState(activeMemo?.title || '');
  const [content, setContent] = useState(activeMemo?.content || '');
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setTitle(activeMemo?.title || '');
    setContent(activeMemo?.content || '');
  }, [activeMemo?.id, activeMemo?.title, activeMemo?.content]);

  if (!activeMemo) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#F4F4F4]">
        <div className="text-gray-400 font-sans">Select or create a memo to start writing.</div>
      </div>
    );
  }

  const handleContentChange = (newTitle: string, newContent: string) => {
    setTitle(newTitle);
    setContent(newContent);

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      updateMemoContent(activeMemo.id, newTitle, newContent);
    }, 1000); // 1s debounce
  };

  const { fontFamily, fontSize, lineHeight, letterSpacing } = activeMemo.settings;

  return (
    <div className="flex-1 relative bg-[#F4F4F4] overflow-hidden flex justify-center p-12">
      {/* 3M Post-it background styling */}
      <div 
        className="w-full max-w-3xl relative shadow-2xl transition-all"
        style={{
          backgroundColor: '#FFF740', // Classic Post-it Yellow
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
          boxShadow: '0 20px 40px -15px rgba(0,0,0,0.2), 0 0 10px rgba(0,0,0,0.05)',
          borderBottomRightRadius: '10px 40px', // Curl effect
        }}
      >
        {/* Subtle noise/texture overlay */}
        <div 
          className="absolute inset-0 opacity-10 mix-blend-multiply pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />

        <div className="relative z-10 p-12 h-full flex flex-col">
          <input
            type="text"
            value={title}
            onChange={(e) => handleContentChange(e.target.value, content)}
            className="w-full bg-transparent border-none outline-none font-bold text-[#333] placeholder-[#333]/40"
            style={{ 
              fontFamily, 
              fontSize: `${fontSize * 1.5}px`, // Title is 1.5x body size
              letterSpacing: `${letterSpacing}px` 
            }}
            placeholder="Memo Title..."
          />
          
          <textarea
            value={content}
            onChange={(e) => handleContentChange(title, e.target.value)}
            className="flex-1 w-full bg-transparent border-none outline-none mt-6 text-[#333] placeholder-[#333]/40 resize-none"
            style={{ 
              fontFamily, 
              fontSize: `${fontSize}px`, 
              lineHeight, 
              letterSpacing: `${letterSpacing}px` 
            }}
            placeholder="Start typing your thoughts..."
          />
        </div>

        <FloatingMenu
          settings={activeMemo.settings}
          onChange={(newSettings) => updateMemoSettings(activeMemo.id, newSettings)}
        />
      </div>
    </div>
  );
}
