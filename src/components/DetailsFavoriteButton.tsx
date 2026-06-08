'use client';

import { useFavorites } from '@/context/FavoritesContext';
import { Property } from '@/lib/properties';
import { Heart } from 'lucide-react';

interface DetailsFavoriteButtonProps {
  property: Property;
}

export default function DetailsFavoriteButton({ property }: DetailsFavoriteButtonProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorited = isFavorite(property.id);

  const toggleFavorite = () => {
    if (favorited) {
      removeFavorite(property.id);
    } else {
      addFavorite(property);
    }
  };

  return (
    <button
      onClick={toggleFavorite}
      className={`flex items-center justify-center gap-2 w-full rounded-xl border py-3 text-xs font-bold transition-all hover:scale-102 active:scale-98 ${
        favorited
          ? 'bg-primary-50 border-primary-500/30 text-primary-500 font-extrabold'
          : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50 hover:border-neutral-300'
      }`}
    >
      <Heart className={`h-4.5 w-4.5 transition-colors ${favorited ? 'fill-primary-500 text-primary-500' : 'text-neutral-500'}`} />
      {favorited ? 'Saved in Favorites' : 'Add to Favorites'}
    </button>
  );
}
