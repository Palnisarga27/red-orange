'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Home, IndianRupee } from 'lucide-react';

interface HomeSearchBarProps {
  locations: string[];
}

export default function HomeSearchBar({ locations }: HomeSearchBarProps) {
  const router = useRouter();
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedBudget, setSelectedBudget] = useState('');

  const budgetOptions = [
    { label: 'Under ₹50 Lakhs', value: '0-5000000' },
    { label: '₹50 Lakhs - ₹1 Crore', value: '5000000-10000000' },
    { label: '₹1 Crore - ₹2.5 Crores', value: '10000000-25000000' },
    { label: 'Above ₹2.5 Crores', value: '25000000-999999999' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    const params = new URLSearchParams();
    if (selectedLocation) params.set('location', selectedLocation);
    if (selectedType) params.set('type', selectedType);
    if (selectedBudget) params.set('budgetRange', selectedBudget);

    router.push(`/properties?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full max-w-4xl mx-auto rounded-3xl bg-white/95 backdrop-blur-md p-4 sm:p-5 shadow-2xl border border-primary-500/10 flex flex-col md:flex-row items-stretch gap-4 md:gap-2 animate-fade-in-up"
    >
      {/* Location Dropdown */}
      <div className="flex-1 flex items-center gap-3.5 px-4 py-2 border-b md:border-b-0 md:border-r border-neutral-100">
        <MapPin className="h-5 w-5 text-primary-500 flex-shrink-0" />
        <div className="flex-grow flex flex-col">
          <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest leading-none mb-1">
            Location
          </label>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-neutral-800 border-none outline-none p-0 cursor-pointer focus:ring-0"
          >
            <option value="">Select Location</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Property Type Dropdown */}
      <div className="flex-1 flex items-center gap-3.5 px-4 py-2 border-b md:border-b-0 md:border-r border-neutral-100">
        <Home className="h-5 w-5 text-primary-500 flex-shrink-0" />
        <div className="flex-grow flex flex-col">
          <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest leading-none mb-1">
            Property Type
          </label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-neutral-800 border-none outline-none p-0 cursor-pointer focus:ring-0"
          >
            <option value="">Select Type</option>
            <option value="Plots">Plots / Plotted Development</option>
            <option value="Villas">Luxury Villas</option>
            <option value="Apartments">Premium Apartments</option>
          </select>
        </div>
      </div>

      {/* Budget Dropdown */}
      <div className="flex-1 flex items-center gap-3.5 px-4 py-2">
        <IndianRupee className="h-5 w-5 text-primary-500 flex-shrink-0" />
        <div className="flex-grow flex flex-col">
          <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest leading-none mb-1">
            Budget Range
          </label>
          <select
            value={selectedBudget}
            onChange={(e) => setSelectedBudget(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-neutral-800 border-none outline-none p-0 cursor-pointer focus:ring-0"
          >
            <option value="">Select Budget</option>
            {budgetOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-primary-500/20 hover:shadow-primary-500/35 transition-all flex items-center justify-center gap-2 group cursor-pointer"
      >
        <Search className="h-4.5 w-4.5 transition-transform group-hover:scale-110" />
        Search Properties
      </button>
    </form>
  );
}
