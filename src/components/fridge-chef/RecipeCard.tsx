'use client';
import type { GenerateRecipeOutput } from '@/ai/flows/generate-recipe';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface RecipeCardProps {
  recipe: GenerateRecipeOutput;
  onToggleFavorite: (recipe: GenerateRecipeOutput) => void;
  isFavorite: boolean;
}

function formatList(text: string | undefined): string[] {
    if (!text) return [];
    if (/(\n|\d+\.|\s-\s|\s\*\s)/.test(text)) {
        return text.split(/\n|\d+\.|\s-\s|\s\*\s/).map(item => item.trim()).filter(Boolean);
    }
    return text.split(',').map(item => item.trim()).filter(Boolean);
}

export function RecipeCard({ recipe, onToggleFavorite, isFavorite }: RecipeCardProps) {
  const ingredientsList = formatList(recipe.ingredients);
  const instructionsList = formatList(recipe.instructions);

  return (
    <Card className="shadow-lg overflow-hidden border-2">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <div className="flex-grow">
            <CardTitle className="text-3xl font-headline">{recipe.title}</CardTitle>
            {recipe.additionalNotes && (
              <CardDescription className="mt-2 text-base">{recipe.additionalNotes}</CardDescription>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full shrink-0 text-muted-foreground hover:text-destructive"
            onClick={() => onToggleFavorite(recipe)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
          >
            <Heart className={`h-6 w-6 transition-all ${isFavorite ? 'fill-destructive text-destructive' : 'fill-transparent'}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold font-headline mb-3">Ingredients</h3>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground bg-muted p-4 rounded-md">
            {ingredientsList.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>
        <Separator />
        <div>
          <h3 className="text-xl font-semibold font-headline mb-3">Instructions</h3>
          <ol className="list-decimal list-inside space-y-3">
            {instructionsList.map((instruction, index) => (
              <li key={index} className="pl-2">{instruction}</li>
            ))}
          </ol>
        </div>
      </CardContent>
    </Card>
  );
}
