'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Property } from '@/lib/properties';
import { useFavorites } from '@/context/FavoritesContext';
import { Heart, MapPin, Calendar, Ruler, Award, ChevronLeft, ChevronRight } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [currentImgIdx, setCurrentImgIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const favorited = isFavorite(property.id);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (favorited) {
      removeFavorite(property.id);
    } else {
      addFavorite(property);
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev === property.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImgIdx((prev) => (prev === 0 ? property.images.length - 1 : prev - 1));
  };

  // Get color configurations depending on type
  const getTypeColors = () => {
    switch (property.propertyType) {
      case 'Plots':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200/50';
      case 'Villas':
        return 'bg-amber-50 text-amber-700 border-amber-200/50';
      case 'Apartments':
        return 'bg-sky-50 text-sky-700 border-sky-200/50';
      default:
        return 'bg-primary-50 text-primary-700 border-primary-200/50';
    }
  };

  return (
    <div
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 animate-scale-in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top Image Section */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-neutral-100">
        <Link href={`/properties/${property.id}`} className="block h-full w-full">
          <img
            src={property.images[currentImgIdx]}
            alt={property.projectName}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

        {/* Dynamic Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className={`rounded-lg border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${getTypeColors()} shadow-sm`}>
            {property.propertyType}
          </span>
          {property.approvals && property.approvals.toLowerCase() !== 'nan' && (
            <span className="flex items-center gap-1 rounded-lg border border-neutral-200/10 bg-black/60 px-2 py-1 text-[9px] font-bold text-white uppercase tracking-wider backdrop-blur-md">
              <Award className="h-3 w-3 text-primary-400" />
              {property.approvals.split('&')[0].trim()}
            </span>
          )}
        </div>

        {/* Favorite Heart Button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 backdrop-blur-sm text-neutral-800 hover:text-primary-500 shadow-sm border border-neutral-200/30 hover:scale-105 active:scale-95 transition-all"
          aria-label={favorited ? 'Remove from saved' : 'Save property'}
        >
          <Heart className={`h-4.5 w-4.5 transition-all ${favorited ? 'fill-primary-500 text-primary-500 scale-110' : 'text-neutral-600'}`} />
        </button>

        {/* Carousel Arrows on Hover */}
        {isHovered && property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-neutral-800 hover:bg-white shadow-sm border border-neutral-200/20 backdrop-blur-sm hover:scale-105 transition-all"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-neutral-800 hover:bg-white shadow-sm border border-neutral-200/20 backdrop-blur-sm hover:scale-105 transition-all"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Dots Indicators */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-10">
            {property.images.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === currentImgIdx ? 'w-4.5 bg-primary-500' : 'w-1.5 bg-white/50'}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Details Container */}
      <Link href={`/properties/${property.id}`} className="flex-1 flex flex-col p-5">
        {/* Developer Badge */}
        <span className="text-[10px] font-semibold text-primary-500 uppercase tracking-widest">
          {property.developer}
        </span>

        {/* Title */}
        <h3 className="mt-1 text-base font-bold text-neutral-900 group-hover:text-primary-500 transition-colors line-clamp-1">
          {property.projectName}
        </h3>

        {/* Location */}
        <div className="mt-1.5 flex items-center gap-1 text-xs text-neutral-500">
          <MapPin className="h-3.5 w-3.5 text-neutral-400 flex-shrink-0" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        {/* Separation Rule */}
        <div className="my-4 border-t border-neutral-100" />

        {/* Specifications Icons Grid */}
        <div className="grid grid-cols-3 gap-2 text-[11px] text-neutral-600 mb-4">
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider flex items-center gap-1 font-light">
              <Ruler className="h-3 w-3" /> Area / Config
            </span>
            <span className="font-semibold text-neutral-800 line-clamp-1 mt-0.5">
              {property.dimensions}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 border-x border-neutral-100 px-2">
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider flex items-center gap-1 font-light">
              <Calendar className="h-3 w-3" /> Possession
            </span>
            <span className="font-semibold text-neutral-800 line-clamp-1 mt-0.5">
              {property.possession}
            </span>
          </div>

          <div className="flex flex-col gap-0.5 pl-2">
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider flex items-center gap-1 font-light">
              Parcel
            </span>
            <span className="font-semibold text-neutral-800 line-clamp-1 mt-0.5">
              {property.landParcel}
            </span>
          </div>
        </div>

        {/* Footer Area: Price and CTA */}
        <div className="mt-auto pt-3 border-t border-neutral-50 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[9px] text-neutral-400 uppercase tracking-wider font-light">Pricing starts at</span>
            <span className="text-base font-extrabold text-neutral-900 tracking-tight font-poppins">
              {property.priceText}
            </span>
          </div>
          <span className="text-xs font-bold text-primary-500 group-hover:text-primary-600 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-all">
            View Details →
          </span>
        </div>
      </Link>
    </div>
  );
}
