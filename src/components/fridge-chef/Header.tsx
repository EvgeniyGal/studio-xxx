'use client';
import type { GenerateRecipeOutput } from '@/ai/flows/generate-recipe';
import { Button } from '@/components/ui/button';
import { ChefHat, Bookmark } from 'lucide-react';
import { FavoritesSheet } from './FavoritesSheet';

interface HeaderProps {
  favorites: GenerateRecipeOutput[];
  onRemoveFavorite: (recipe: GenerateRecipeOutput) => void;
  hasMounted: boolean;
}

export function Header({ favorites, onRemoveFavorite, hasMounted }: HeaderProps) {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <ChefHat className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline tracking-tight">
              FridgeChef
            </h1>
          </div>
          <div className="flex items-center">
            {hasMounted && (
              <FavoritesSheet favorites={favorites} onRemoveFavorite={onRemoveFavorite}>
                <Button variant="ghost" size="icon" className="relative">
                  <Bookmark className="h-6 w-6" />
                  <span className="sr-only">Saved Recipes</span>
                  {favorites.length > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {favorites.length}
                    </span>
                  )}
                </Button>
              </FavoritesSheet>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
