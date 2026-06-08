'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useFavorites } from '@/context/FavoritesContext';
import { Heart, Menu, X, Phone, MessageSquare } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { favorites, setIsDrawerOpen } = useFavorites();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add scroll class for beautiful shadow effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Properties', href: '/properties' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-50/90 backdrop-blur-md shadow-sm border-b border-primary-500/10'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2 group">
              <img
                src="/Logo.svg"
                alt="Red Orange Logo"
                className="h-10 w-auto object-contain transform group-hover:scale-105 transition-all duration-300"
              />
              <span className="text-2xl font-bold tracking-tight font-poppins text-neutral-900 group-hover:text-primary-500 transition-colors">
                Red<span className="text-primary-600">Orange</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-all duration-200 relative py-1 hover:text-primary-500 ${
                  isActive(link.href)
                    ? 'text-primary-500 font-semibold'
                    : 'text-neutral-800'
                }`}
              >
                {link.name}
                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-primary-600 to-primary-500 animate-scale-in" />
                )}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Call Now button */}
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 rounded-xl border border-primary-500/20 bg-primary-50 px-4 py-2 text-xs font-semibold text-primary-600 hover:bg-primary-100 transition-all hover:scale-102"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Now
            </a>

            {/* Favorite Indicator */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative p-2.5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 hover:border-primary-500/30 text-neutral-800 hover:text-primary-500 transition-all"
              aria-label="Open saved properties"
            >
              <Heart className={`h-5 w-5 ${favorites.length > 0 ? 'fill-primary-500 text-primary-500' : ''}`} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-[10px] font-bold text-white ring-2 ring-white animate-bounce">
                  {favorites.length}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex md:hidden items-center gap-3">
            {/* Heart Button Mobile */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative p-2 rounded-lg border border-neutral-200 bg-white text-neutral-800"
            >
              <Heart className={`h-5 w-5 ${favorites.length > 0 ? 'fill-primary-500 text-primary-500' : ''}`} />
              {favorites.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-primary-500 text-[9px] font-bold text-white ring-2 ring-white">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg border border-neutral-200 bg-white text-neutral-800 hover:bg-neutral-50 transition-colors"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-neutral-200 shadow-xl animate-fade-in">
          <div className="space-y-1 px-4 py-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-xl px-4 py-3 text-base font-semibold ${
                  isActive(link.href)
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-neutral-800 hover:bg-neutral-50 hover:text-primary-500'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-neutral-100 flex flex-col gap-3">
              <a
                href="tel:+919876543210"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary-500 py-3 text-sm font-semibold text-white shadow-md hover:bg-primary-600 transition-all"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi%20Red%20Orange,%20I%20am%20looking%20for%20premium%20properties%20in%20Bangalore.%20Please%20connect%20with%20me."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-600 transition-all"
              >
                <MessageSquare className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
