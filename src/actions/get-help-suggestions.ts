'use server';

import { getContextualHelpSuggestions } from '@/ai/flows/contextual-help-suggestions';

export async function fetchHelpSuggestions(userData: string, currentActivity: string) {
  try {
    const suggestions = await getContextualHelpSuggestions({
      userData,
      currentActivity,
    });
    return suggestions.suggestedTopics;
  } catch (error) {
    console.error('Error fetching help suggestions:', error);
    return ['Error: Could not fetch suggestions. Please try again later.'];
  }
}
