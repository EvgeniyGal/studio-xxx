'use client';
import type { GenerateRecipeOutput } from '@/ai/flows/generate-recipe';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Trash2, Frown } from 'lucide-react';
import React from 'react';

interface FavoritesSheetProps {
  favorites: GenerateRecipeOutput[];
  onRemoveFavorite: (recipe: GenerateRecipeOutput) => void;
  children: React.ReactNode;
}

export function FavoritesSheet({ favorites, onRemoveFavorite, children }: FavoritesSheetProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="text-2xl font-headline">Saved Recipes</SheetTitle>
          <SheetDescription>
            Your collection of favorite recipes.
          </SheetDescription>
        </SheetHeader>
        <Separator className="my-4" />
        {favorites.length > 0 ? (
          <ScrollArea className="h-[calc(100vh-12rem)] pr-4">
            <div className="space-y-4">
              {favorites.map((recipe) => (
                <div key={recipe.title} className="p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors">
                  <div className="flex justify-between items-start">
                    <h3 className="font-semibold font-headline text-lg mb-2">{recipe.title}</h3>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 shrink-0"
                      onClick={() => onRemoveFavorite(recipe)}
                      aria-label={`Remove ${recipe.title}`}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{recipe.ingredients}</p>
                </div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-12rem)] text-center">
            <Frown className="w-16 h-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold font-headline">No favorites yet!</h3>
            <p className="text-muted-foreground mt-2">
              Generate some recipes and save the ones you love.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
