import { Type, ArrowDownUp, MoveHorizontal, Baseline } from 'lucide-react';
import { MemoSettings } from '../types';

interface FloatingMenuProps {
  settings: MemoSettings;
  onChange: (settings: Partial<MemoSettings>) => void;
}

const fontFamilies = [
  { name: 'Inter (Sans)', value: 'var(--font-inter)' },
  { name: 'Merriweather (Serif)', value: 'var(--font-merriweather)' },
  { name: 'Fira Code (Mono)', value: 'var(--font-fira-code)' },
  { name: 'Caveat (Handwriting)', value: 'var(--font-caveat)' },
];

export function FloatingMenu({ settings, onChange }: FloatingMenuProps) {
  return (
    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-black/5 flex flex-col gap-3 z-50 text-sm text-[#333] select-none transition-all hover:bg-white">
      {/* Font Family */}
      <div className="flex items-center gap-3">
        <Type size={16} className="text-gray-400" />
        <select
          value={settings.fontFamily}
          onChange={(e) => onChange({ fontFamily: e.target.value })}
          className="bg-transparent outline-none cursor-pointer hover:bg-black/5 rounded px-1 py-0.5 transition-colors w-32"
        >
          {fontFamilies.map((font) => (
            <option key={font.value} value={font.value}>
              {font.name}
            </option>
          ))}
        </select>
      </div>

      {/* Font Size */}
      <div className="flex items-center gap-3">
        <Baseline size={16} className="text-gray-400" />
        <input
          type="range"
          min="12"
          max="36"
          value={settings.fontSize}
          onChange={(e) => onChange({ fontSize: Number(e.target.value) })}
          className="w-24 accent-[#666]"
        />
        <span className="w-6 text-xs text-gray-500 font-mono text-right">{settings.fontSize}</span>
      </div>

      {/* Line Height */}
      <div className="flex items-center gap-3">
        <ArrowDownUp size={16} className="text-gray-400" />
        <input
          type="range"
          min="1"
          max="2.5"
          step="0.1"
          value={settings.lineHeight}
          onChange={(e) => onChange({ lineHeight: Number(e.target.value) })}
          className="w-24 accent-[#666]"
        />
        <span className="w-6 text-xs text-gray-500 font-mono text-right">{settings.lineHeight.toFixed(1)}</span>
      </div>

      {/* Letter Spacing */}
      <div className="flex items-center gap-3">
        <MoveHorizontal size={16} className="text-gray-400" />
        <input
          type="range"
          min="-2"
          max="10"
          step="0.5"
          value={settings.letterSpacing}
          onChange={(e) => onChange({ letterSpacing: Number(e.target.value) })}
          className="w-24 accent-[#666]"
        />
        <span className="w-6 text-xs text-gray-500 font-mono text-right">{settings.letterSpacing}</span>
      </div>
    </div>
  );
}
