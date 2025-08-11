// src/ai/flows/generate-recipe.ts
'use server';
/**
 * @fileOverview A recipe generation AI agent.
 *
 * - generateRecipe - A function that handles the recipe generation process.
 * - GenerateRecipeInput - The input type for the generateRecipe function.
 * - GenerateRecipeOutput - The return type for the generateRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeInputSchema = z.object({
  ingredients: z.string().describe('A comma-separated list of ingredients available.'),
  preferences: z.string().optional().describe('Any dietary restrictions or preferences.')
});
export type GenerateRecipeInput = z.infer<typeof GenerateRecipeInputSchema>;

const GenerateRecipeOutputSchema = z.object({
  title: z.string().describe('The title of the recipe.'),
  ingredients: z.string().describe('A list of ingredients needed for the recipe.'),
  instructions: z.string().describe('Step-by-step instructions for preparing the recipe.'),
  additionalNotes: z.string().optional().describe('Any additional notes or tips for the recipe.')
});
export type GenerateRecipeOutput = z.infer<typeof GenerateRecipeOutputSchema>;

export async function generateRecipe(input: GenerateRecipeInput): Promise<GenerateRecipeOutput> {
  return generateRecipeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipePrompt',
  input: {schema: GenerateRecipeInputSchema},
  output: {schema: GenerateRecipeOutputSchema},
  prompt: `You are a world-class chef specializing in creating recipes based on available ingredients.

  I will provide you with a list of ingredients and any dietary preferences. You will generate a recipe that utilizes those ingredients.
  The recipe should include a title, a list of ingredients, step-by-step instructions, and any additional notes or tips.

  Ingredients: {{{ingredients}}}
  Preferences: {{{preferences}}}
  Output the recipe in a JSON format with the fields: title, ingredients, instructions, additionalNotes. Be as detailed as possible in the instructions.
  `,
});

const generateRecipeFlow = ai.defineFlow(
  {
    name: 'generateRecipeFlow',
    inputSchema: GenerateRecipeInputSchema,
    outputSchema: GenerateRecipeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
