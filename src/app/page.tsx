'use client';

import { useState, useEffect } from 'react';
import type { GenerateRecipeOutput } from '@/ai/flows/generate-recipe';
import { generateRecipe } from '@/ai/flows/generate-recipe';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/fridge-chef/Header';
import { RecipeCard } from '@/components/fridge-chef/RecipeCard';
import { LoadingSpinner } from '@/components/fridge-chef/LoadingSpinner';

export default function Home() {
  const [ingredients, setIngredients] = useState('');
  const [preferences, setPreferences] = useState('');
  const [recipe, setRecipe] = useState<GenerateRecipeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [favorites, setFavorites] = useState<GenerateRecipeOutput[]>([]);
  const { toast } = useToast();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (hasMounted) {
      try {
        const savedFavorites = localStorage.getItem('fridge-chef-favorites');
        if (savedFavorites) {
          setFavorites(JSON.parse(savedFavorites));
        }
      } catch (error) {
        console.error("Failed to load favorites from localStorage", error);
        toast({
          title: "Error",
          description: "Could not load your saved recipes.",
          variant: "destructive",
        });
      }
    }
  }, [hasMounted, toast]);

  const handleGenerateRecipe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingredients.trim()) {
      toast({
        title: "Missing Ingredients",
        description: "Please enter some ingredients to get started.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setRecipe(null);
    try {
      const result = await generateRecipe({ ingredients, preferences });
      setRecipe(result);
    } catch (error) {
      console.error("Failed to generate recipe:", error);
      toast({
        title: "Error Generating Recipe",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = (recipeToToggle: GenerateRecipeOutput) => {
    let updatedFavorites;
    if (favorites.some(fav => fav.title === recipeToToggle.title)) {
      updatedFavorites = favorites.filter(fav => fav.title !== recipeToToggle.title);
      toast({ title: "Recipe Removed", description: `"${recipeToToggle.title}" removed from your favorites.` });
    } else {
      updatedFavorites = [...favorites, recipeToToggle];
      toast({ title: "Recipe Saved!", description: `"${recipeToToggle.title}" has been added to your favorites.` });
    }
    setFavorites(updatedFavorites);
    if(hasMounted) {
      localStorage.setItem('fridge-chef-favorites', JSON.stringify(updatedFavorites));
    }
  };
  
  const isFavorite = (recipeTitle: string) => {
    if (!hasMounted) return false;
    return favorites.some(fav => fav.title === recipeTitle);
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header favorites={favorites} onRemoveFavorite={toggleFavorite} hasMounted={hasMounted} />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-lg overflow-hidden border-2">
            <CardContent className="p-6 md:p-8">
              <form onSubmit={handleGenerateRecipe} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="ingredients" className="text-lg font-headline">What's in your fridge?</Label>
                  <p className="text-sm text-muted-foreground">
                    List the ingredients you have, separated by commas.
                  </p>
                  <Textarea
                    id="ingredients"
                    placeholder="e.g., chicken breast, broccoli, garlic, olive oil"
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    className="min-h-[120px] text-base"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferences" className="text-lg font-headline">Any preferences?</Label>
                   <p className="text-sm text-muted-foreground">
                    Optional: mention any dietary restrictions or preferences.
                  </p>
                  <Input
                    id="preferences"
                    placeholder="e.g., vegetarian, gluten-free, spicy"
                    value={preferences}
                    onChange={(e) => setPreferences(e.target.value)}
                    className="text-base"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full text-lg font-bold" disabled={isLoading}>
                  {isLoading ? (
                    <LoadingSpinner />
                  ) : (
                    'Generate Recipe'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {isLoading && !recipe && (
             <div className="text-center mt-12 animate-in fade-in-0 duration-500">
                <LoadingSpinner className="h-12 w-12 mx-auto" />
                <p className="mt-4 text-muted-foreground font-semibold">Creating a delicious recipe for you...</p>
             </div>
          )}

          {recipe && (
            <div className="mt-12 animate-in fade-in-0 duration-500">
              <RecipeCard 
                recipe={recipe} 
                onToggleFavorite={toggleFavorite}
                isFavorite={isFavorite(recipe.title)}
              />
            </div>
          )}
        </div>
      </main>
      <footer className="text-center p-4 text-muted-foreground text-sm">
        Powered by FridgeChef
      </footer>
    </div>
  );
}
