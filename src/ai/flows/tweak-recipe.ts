// tweak-recipe.ts
'use server';
/**
 * @fileOverview Recipe tweaking flow.
 *
 * Allows users to adjust a recipe according to their preferences.
 * Exports:
 * - tweakRecipe: Function to tweak the recipe.
 * - TweakRecipeInput: Input type for the tweakRecipe function.
 * - TweakRecipeOutput: Output type for the tweakRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TweakRecipeInputSchema = z.object({
  recipe: z.string().describe('The original recipe to be tweaked.'),
  preferences: z.string().describe('User preferences for tweaking the recipe (e.g., spicier, less salt).'),
});
export type TweakRecipeInput = z.infer<typeof TweakRecipeInputSchema>;

const TweakRecipeOutputSchema = z.object({
  tweakedRecipe: z.string().describe('The tweaked recipe based on user preferences.'),
});
export type TweakRecipeOutput = z.infer<typeof TweakRecipeOutputSchema>;

export async function tweakRecipe(input: TweakRecipeInput): Promise<TweakRecipeOutput> {
  return tweakRecipeFlow(input);
}

const tweakRecipePrompt = ai.definePrompt({
  name: 'tweakRecipePrompt',
  input: {schema: TweakRecipeInputSchema},
  output: {schema: TweakRecipeOutputSchema},
  prompt: `You are a recipe tweaking expert.

  The user wants to adjust the following recipe based on their preferences. Tweak the recipe to satisfy the user's preferences.

  Original Recipe: {{{recipe}}}
  User Preferences: {{{preferences}}}
  `,
});

const tweakRecipeFlow = ai.defineFlow(
  {
    name: 'tweakRecipeFlow',
    inputSchema: TweakRecipeInputSchema,
    outputSchema: TweakRecipeOutputSchema,
  },
  async input => {
    const {output} = await tweakRecipePrompt(input);
    return output!;
  }
);
