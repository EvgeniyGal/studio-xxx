// This is a server action.
'use server';

/**
 * @fileOverview A flow for suggesting ingredient alternatives.
 *
 * - suggestIngredientAlternatives - A function that suggests ingredient alternatives.
 * - SuggestIngredientAlternativesInput - The input type for the suggestIngredientAlternatives function.
 * - SuggestIngredientAlternativesOutput - The return type for the suggestIngredientAlternatives function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestIngredientAlternativesInputSchema = z.object({
  ingredient: z.string().describe('The ingredient to find alternatives for.'),
  availableIngredients: z.array(z.string()).describe('The ingredients that are currently available.'),
});

export type SuggestIngredientAlternativesInput = z.infer<typeof SuggestIngredientAlternativesInputSchema>;

const SuggestIngredientAlternativesOutputSchema = z.object({
  alternatives: z.array(z.string()).describe('A list of suggested ingredient alternatives.'),
});

export type SuggestIngredientAlternativesOutput = z.infer<typeof SuggestIngredientAlternativesOutputSchema>;

export async function suggestIngredientAlternatives(input: SuggestIngredientAlternativesInput): Promise<SuggestIngredientAlternativesOutput> {
  return suggestIngredientAlternativesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestIngredientAlternativesPrompt',
  input: {schema: SuggestIngredientAlternativesInputSchema},
  output: {schema: SuggestIngredientAlternativesOutputSchema},
  prompt: `Suggest ingredient alternatives for {{ingredient}}, considering the following available ingredients: {{availableIngredients}}. Return a list of alternatives that would work well in a recipe.`,
});

const suggestIngredientAlternativesFlow = ai.defineFlow(
  {
    name: 'suggestIngredientAlternativesFlow',
    inputSchema: SuggestIngredientAlternativesInputSchema,
    outputSchema: SuggestIngredientAlternativesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
