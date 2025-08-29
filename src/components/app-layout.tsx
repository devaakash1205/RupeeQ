import type { ReactNode } from 'react';
import Image from 'next/image';
import { Bell } from 'lucide-react';
import { BottomNav } from './bottom-nav';
import { ContextualHelp } from './contextual-help';
import { StoragePermissionBanner } from './storage-permission-banner';

type AppLayoutProps = {
  children: ReactNode;
  title: string;
};

export function AppLayout({ children, title }: AppLayoutProps) {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#6745bb] to-[#4ba37b] font-body">
      <div className="max-w-sm mx-auto bg-gray-50 flex flex-col min-h-screen shadow-2xl">
        <header className="p-4 flex items-center justify-between sticky top-0 bg-gray-50/80 backdrop-blur-sm z-10 border-b">
          <div className="flex items-center gap-2">
            <Image 
              src="https://rupeeq.com/public/web/images/global/icons/fav-icon-dublicate.png"
              alt="Rupeeq Icon"
              width={32}
              height={32}
              data-ai-hint="logo icon"
            />
            <h1 className="text-xl font-bold text-gray-800">{title}</h1>
          </div>
          <div className="flex items-center gap-4">
             <ContextualHelp />
            <button aria-label="Notifications">
              <Bell className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </header>
        
        <main className="flex-grow p-4 overflow-y-auto relative">
          {children}
        </main>
        
        <StoragePermissionBanner />
        <BottomNav />
      </div>
    </div>
  );
}
