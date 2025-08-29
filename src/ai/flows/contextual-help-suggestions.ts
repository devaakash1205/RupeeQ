'use server';

/**
 * @fileOverview Provides contextual help suggestions based on user data and activity.
 *
 * - getContextualHelpSuggestions - A function that generates relevant help topics.
 * - ContextualHelpSuggestionsInput - The input type for the getContextualHelpSuggestions function.
 * - ContextualHelpSuggestionsOutput - The return type for the getContextualHelpSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextualHelpSuggestionsInputSchema = z.object({
  userData: z.string().describe('User data including demographics and transaction history.'),
  currentActivity: z.string().describe('Description of the user\'s current activity within the app.'),
});
export type ContextualHelpSuggestionsInput = z.infer<typeof ContextualHelpSuggestionsInputSchema>;

const ContextualHelpSuggestionsOutputSchema = z.object({
  suggestedTopics: z.array(z.string()).describe('A list of relevant help topics for the user.'),
});
export type ContextualHelpSuggestionsOutput = z.infer<typeof ContextualHelpSuggestionsOutputSchema>;

export async function getContextualHelpSuggestions(input: ContextualHelpSuggestionsInput): Promise<ContextualHelpSuggestionsOutput> {
  return contextualHelpSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextualHelpSuggestionsPrompt',
  input: {schema: ContextualHelpSuggestionsInputSchema},
  output: {schema: ContextualHelpSuggestionsOutputSchema},
  prompt: `You are an AI assistant that provides contextual help suggestions to users of a financial application.
  Based on the user's data and current activity, suggest relevant help topics that can assist the user.

  User Data: {{{userData}}}
  Current Activity: {{{currentActivity}}}

  Provide a list of suggested help topics that are most relevant to the user's situation.
  Consider topics such as loan applications, eligibility criteria, repayment schedules, profile settings, and troubleshooting common issues.
  The topics should be clear, concise, and actionable for the user.
  Ensure that the suggestions are tailored to the specific context and avoid generic or irrelevant recommendations.
  Output should be a JSON array of strings. Do not provide any introductory or concluding remarks, just the array.`,
});

const contextualHelpSuggestionsFlow = ai.defineFlow(
  {
    name: 'contextualHelpSuggestionsFlow',
    inputSchema: ContextualHelpSuggestionsInputSchema,
    outputSchema: ContextualHelpSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
