'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useFavorites } from '@/context/FavoritesContext';
import { X, Trash2, MessageSquare, ExternalLink, RefreshCw } from 'lucide-react';

export default function FavoritesDrawer() {
  const { favorites, removeFavorite, isDrawerOpen, setIsDrawerOpen } = useFavorites();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close on Escape press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsDrawerOpen]);

  // Disable body scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isDrawerOpen]);

  if (!isDrawerOpen) return null;

  // Prefill WhatsApp text with details of all favorited items
  const generateWhatsAppLink = () => {
    const baseText = "Hi Red Orange, I am interested in inquiring about the following properties from your website:\n\n";
    const itemsText = favorites
      .map((item, idx) => `${idx + 1}. *${item.title}* (${item.propertyType}) in ${item.location} - Starts at: ${item.priceText}`)
      .join("\n");
    const closingText = "\n\nPlease share brochure materials, layout maps, and pricing sheets. Thank you!";
    const fullText = encodeURIComponent(baseText + itemsText + closingText);
    return `https://wa.me/919876543210?text=${fullText}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fade-in">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm"
        onClick={() => setIsDrawerOpen(false)}
      />

      {/* Drawer content panel */}
      <div
        ref={drawerRef}
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-brand-cream shadow-2xl border-l border-primary-500/10 animate-scale-in"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-100 p-5">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-neutral-900 font-poppins">Saved Properties</h2>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-100 text-[10px] font-bold text-primary-600">
              {favorites.length}
            </span>
          </div>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-5">
          {favorites.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center space-y-4">
              <div className="rounded-full bg-primary-50 p-4 text-primary-500">
                <X className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-neutral-800">No properties saved yet</p>
                <p className="text-xs text-neutral-400 max-w-[240px] leading-relaxed">
                  Browse our premium properties list and click the heart icon on any listing to save it here.
                </p>
              </div>
              <Link
                href="/properties"
                onClick={() => setIsDrawerOpen(false)}
                className="rounded-xl bg-primary-500 px-5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-primary-600 transition-all hover:scale-102"
              >
                Browse Listings
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {favorites.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 rounded-xl border border-neutral-100 bg-white p-3.5 shadow-sm hover:border-primary-500/20 transition-all group"
                >
                  <div className="relative h-16 w-20 overflow-hidden rounded-lg bg-neutral-100 flex-shrink-0">
                    <img
                      src={item.images[0]}
                      alt={item.projectName}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-bold text-primary-500 uppercase tracking-widest block">
                      {item.developer}
                    </span>
                    <h4 className="font-bold text-sm text-neutral-900 truncate group-hover:text-primary-500 transition-colors">
                      {item.projectName}
                    </h4>
                    <p className="text-[10px] text-neutral-400 truncate mb-1">{item.location}</p>
                    <span className="font-semibold text-xs text-neutral-800 font-poppins">{item.priceText}</span>
                  </div>

                  <div className="flex flex-col justify-between items-end">
                    <button
                      onClick={() => removeFavorite(item.id)}
                      className="rounded-lg p-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                    <Link
                      href={`/properties/${item.id}`}
                      onClick={() => setIsDrawerOpen(false)}
                      className="text-[10px] text-primary-500 font-semibold flex items-center gap-0.5 hover:underline"
                    >
                      View <ExternalLink className="h-2.5 w-2.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {favorites.length > 0 && (
          <div className="border-t border-neutral-100 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-neutral-400 mb-1">
              <span>Saved Listings</span>
              <span className="font-bold text-neutral-800">{favorites.length} items</span>
            </div>

            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/10 hover:bg-emerald-600 hover:scale-101 active:scale-98 transition-all"
            >
              <MessageSquare className="h-4.5 w-4.5" />
              WhatsApp Multi-Inquiry
            </a>

            <button
              onClick={() => setIsDrawerOpen(false)}
              className="w-full rounded-xl border border-neutral-200 py-2.5 text-xs font-semibold text-neutral-500 hover:bg-neutral-50 transition-colors"
            >
              Continue Browsing
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
