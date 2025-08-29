'use client';

import { Check, Shield } from 'lucide-react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Button } from './ui/button';

export function StoragePermissionBanner() {
  const [permission, setPermission] = useLocalStorage('storagePermission', 'undecided');

  if (permission !== 'undecided') {
    return null;
  }

  return (
    <div className="sticky bottom-16 left-0 right-0 z-20 p-4">
        <div className="bg-background border rounded-lg shadow-lg p-4 animate-fade-in-scale">
        <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/10 rounded-full">
                <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
            <h3 className="font-semibold text-gray-800">Your Privacy Matters</h3>
            <p className="text-sm text-muted-foreground mt-1">
                Can we store some data on your device to enhance your app experience?
            </p>
            </div>
        </div>
        <div className="flex justify-end gap-2 mt-4">
            <Button variant="ghost" size="sm" onClick={() => setPermission('denied')}>
            Decline
            </Button>
            <Button size="sm" onClick={() => setPermission('granted')}>
            <Check className="mr-2" /> Allow
            </Button>
        </div>
        </div>
    </div>
  );
}
