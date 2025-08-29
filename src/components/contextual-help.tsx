'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { HelpCircle, Loader2, ServerCrash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { fetchHelpSuggestions } from '@/actions/get-help-suggestions';
import { ScrollArea } from './ui/scroll-area';

export function ContextualHelp() {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pathname = usePathname();

  const getActivityDescription = (path: string): string => {
    if (path.startsWith('/apply')) return 'User is on the loan application page.';
    if (path === '/dashboard') return 'User is viewing the main dashboard with loan products.';
    if (path === '/loans') return 'User is checking their loan history and status.';
    if (path === '/profile') return 'User is viewing their profile and settings.';
    if (path === '/eligibility') return 'User is checking their loan eligibility results.';
    return 'User is on an unknown page.';
  };

  const handleOpen = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestions([]);

    const MOCKED_USER_DATA = "User is 32 years old, has a good credit score, and has previously taken a short-term loan which was repaid on time.";
    const currentActivity = getActivityDescription(pathname);

    try {
      const result = await fetchHelpSuggestions(MOCKED_USER_DATA, currentActivity);
      if(result[0].startsWith('Error:')) {
        setError(result[0]);
        setSuggestions([]);
      } else {
        setSuggestions(result);
      }
    } catch (e) {
      setError('An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Sheet onOpenChange={(open) => open && handleOpen()}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Help">
          <HelpCircle className="w-6 h-6 text-gray-600" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Need some help?</SheetTitle>
          <SheetDescription>
            Based on your current activity, here are some topics you might find useful.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[calc(100%-4rem)] mt-4 pr-4">
          <div className="space-y-4">
            {isLoading && (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            )}
            {error && (
               <div className="flex flex-col items-center justify-center text-center text-destructive bg-red-50 p-4 rounded-lg">
                <ServerCrash className="w-10 h-10 mb-2" />
                <p className="font-semibold">Something went wrong</p>
                <p className="text-sm">{error}</p>
              </div>
            )}
            {!isLoading && !error && suggestions.length > 0 && (
              <ul className="space-y-2">
                {suggestions.map((topic, index) => (
                  <li key={index} className="p-3 bg-violet-50 rounded-lg text-sm font-medium text-violet-800 border border-violet-200 hover:bg-violet-100 cursor-pointer transition-colors">
                    {topic}
                  </li>
                ))}
              </ul>
            )}
            {!isLoading && !error && suggestions.length === 0 && (
                <div className="text-center text-gray-500 py-8">
                    <p>No suggestions found for this page.</p>
                </div>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
