import { Cloud, CloudOff, RefreshCw } from 'lucide-react';
import { useMemoStore } from '../store/useMemoStore';

export function Header() {
  const { syncStatus } = useMemoStore();

  return (
    <header className="h-12 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-20">
      <div className="flex items-center space-x-2">
        <span className="font-semibold text-gray-800">Workspace</span>
      </div>

      <div className="flex items-center">
        {syncStatus === 'saving' && (
          <div className="flex items-center text-[#555] text-sm animate-pulse">
            <RefreshCw size={16} className="mr-2 animate-spin" />
            Saving...
          </div>
        )}
        {syncStatus === 'saved' && (
          <div className="flex items-center text-green-600 text-sm">
            <Cloud size={16} className="mr-2" />
            Saved to Cloud
          </div>
        )}
        {syncStatus === 'error' && (
          <div className="flex items-center text-red-500 text-sm">
            <CloudOff size={16} className="mr-2" />
            Sync Error
          </div>
        )}
        {syncStatus === 'idle' && (
          <div className="flex items-center text-gray-400 text-sm">
            <Cloud size={16} className="mr-2" />
            Up to date
          </div>
        )}
      </div>
    </header>
  );
}
