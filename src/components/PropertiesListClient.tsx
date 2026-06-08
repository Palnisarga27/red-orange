'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Property } from '@/lib/properties';
import PropertyCard from '@/components/PropertyCard';
import { Search, SlidersHorizontal, ArrowUpDown, X, IndianRupee, MapPin, Award, Layers } from 'lucide-react';

interface PropertiesListClientProps {
  initialProperties: Property[];
  locations: string[];
  developers: string[];
}

export default function PropertiesListClient({
  initialProperties,
  locations,
  developers,
}: PropertiesListClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Mobile filters sheet visibility
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedDevelopers, setSelectedDevelopers] = useState<string[]>([]);
  const [selectedBHKs, setSelectedBHKs] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 100000000 }); // Max 10 Crore
  const [sortBy, setSortBy] = useState('featured');

  // Load initial filters from URL params if present
  useEffect(() => {
    const locParam = searchParams.get('location');
    const typeParam = searchParams.get('type');
    const budgetParam = searchParams.get('budgetRange');

    if (locParam) {
      setSelectedLocations([locParam]);
    }
    if (typeParam) {
      setSelectedTypes([typeParam]);
    }
    if (budgetParam) {
      const [min, max] = budgetParam.split('-').map(Number);
      if (!isNaN(min) && !isNaN(max)) {
        setPriceRange({ min, max });
      }
    }
  }, [searchParams]);

  // Extract BHK count from configuration strings
  const getBhkCount = (dims: string): string[] => {
    const bhks: string[] = [];
    const match = dims.match(/\b(\d+)(-\d+)?\s*bhk\b/i);
    if (match) {
      if (match[2]) {
        // e.g. "3-4 Bhk"
        const start = parseInt(match[1]);
        const end = parseInt(match[2].replace('-', ''));
        for (let i = start; i <= end; i++) {
          bhks.push(`${i} BHK`);
        }
      } else {
        // e.g. "4 Bhk"
        bhks.push(`${match[1]} BHK`);
      }
    }
    return bhks;
  };

  // Compile active properties list dynamically
  const filteredProperties = useMemo(() => {
    return initialProperties
      .filter((prop) => {
        // 1. Search Query
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          const matchTitle = prop.title.toLowerCase().includes(q);
          const matchLoc = prop.location.toLowerCase().includes(q);
          const matchDev = prop.developer.toLowerCase().includes(q);
          if (!matchTitle && !matchLoc && !matchDev) return false;
        }

        // 2. Property Types
        if (selectedTypes.length > 0 && !selectedTypes.includes(prop.propertyType)) {
          return false;
        }

        // 3. Locations
        if (selectedLocations.length > 0 && !selectedLocations.includes(prop.location)) {
          return false;
        }

        // 4. Developers
        if (selectedDevelopers.length > 0 && !selectedDevelopers.includes(prop.developer)) {
          return false;
        }

        // 5. BHK configurations (Villas/Apartments specific)
        if (selectedBHKs.length > 0) {
          if (prop.propertyType === 'Plots') return false; // Plots do not have BHKs
          const itemBhks = getBhkCount(prop.dimensions);
          const hasMatchingBhk = itemBhks.some((bhk) => selectedBHKs.includes(bhk));
          if (!hasMatchingBhk) return false;
        }

        // 6. Price Range
        if (prop.priceMin > 0) {
          // If property has pricing, check overlapping ranges
          const minOverlaps = prop.priceMin >= priceRange.min && prop.priceMin <= priceRange.max;
          const maxOverlaps = prop.priceMax > 0 ? (prop.priceMax >= priceRange.min && prop.priceMax <= priceRange.max) : minOverlaps;
          if (!minOverlaps && !maxOverlaps) return false;
        } else if (priceRange.min > 0) {
          // If search is filtering by budget, but property budget is undefined/NaN, hide it
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        // Sorting Logic
        if (sortBy === 'price-low') {
          return (a.priceMin || 999999999) - (b.priceMin || 999999999);
        }
        if (sortBy === 'price-high') {
          return (b.priceMax || 0) - (a.priceMax || 0);
        }
        if (sortBy === 'possession') {
          return (a.possessionYear || 2099) - (b.possessionYear || 2099);
        }
        if (sortBy === 'land-parcel') {
          // parse parcel sizes e.g. "20 Acres", "3.5 Acres"
          const getAcres = (str: string): number => {
            const match = str.match(/[\d.]+/);
            return match ? parseFloat(match[0]) : 0;
          };
          return getAcres(b.landParcel) - getAcres(a.landParcel);
        }
        // Default 'featured' is slNo sorting
        return a.slNo - b.slNo;
      });
  }, [
    initialProperties,
    searchQuery,
    selectedTypes,
    selectedLocations,
    selectedDevelopers,
    selectedBHKs,
    priceRange,
    sortBy,
  ]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedTypes([]);
    setSelectedLocations([]);
    setSelectedDevelopers([]);
    setSelectedBHKs([]);
    setPriceRange({ min: 0, max: 100000000 });
    setSortBy('featured');
    router.push('/properties'); // Reset URL
  };

  // Quick helper to format rupee numbers
  const formatRupee = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(0)} L`;
    return `₹${val}`;
  };

  const removeFilterTag = (type: 'type' | 'location' | 'developer' | 'bhk', val: string) => {
    if (type === 'type') setSelectedTypes(selectedTypes.filter((t) => t !== val));
    if (type === 'location') setSelectedLocations(selectedLocations.filter((l) => l !== val));
    if (type === 'developer') setSelectedDevelopers(selectedDevelopers.filter((d) => d !== val));
    if (type === 'bhk') setSelectedBHKs(selectedBHKs.filter((b) => b !== val));
  };

  // Compile active tags
  const activeTagsCount =
    selectedTypes.length + selectedLocations.length + selectedDevelopers.length + selectedBHKs.length;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      
      {/* 1. Header Area */}
      <div className="mb-10 text-center sm:text-left">
        <span className="text-xs font-bold text-primary-500 uppercase tracking-widest block">Premium Catalog</span>
        <h1 className="text-3xl font-extrabold text-neutral-900 tracking-tight font-poppins mt-1">
          Explore Properties in East Bangalore
        </h1>
        <p className="text-sm text-neutral-400 font-light mt-1">
          Real-time consolidation of 95 active listings across Sarjapur, Varthur, and Bagalur.
        </p>
      </div>

      {/* 2. Search & Filter Bar Controls */}
      <div className="mb-8 flex flex-col sm:flex-row gap-4 items-stretch justify-between">
        {/* Keyword Search */}
        <div className="relative flex-grow max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search by Developer, Project or Sub-locality..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-neutral-200 text-sm placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/20 shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-950"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Sort & Mobile Filter Toggle */}
        <div className="flex items-center gap-3 justify-end">
          {/* Sorting Selector */}
          <div className="flex items-center gap-2 rounded-xl bg-white border border-neutral-200 px-3 py-2 text-xs shadow-sm">
            <ArrowUpDown className="h-4 w-4 text-neutral-400 flex-shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none outline-none font-semibold text-neutral-700 cursor-pointer focus:ring-0 p-0"
            >
              <option value="featured">Sort by: Default</option>
              <option value="price-low">Budget: Low to High</option>
              <option value="price-high">Budget: High to Low</option>
              <option value="possession">Possession: Earliest First</option>
              <option value="land-parcel">Land Parcel: Largest First</option>
            </select>
          </div>

          {/* Filter Toggle Mobile */}
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="md:hidden flex items-center gap-2 rounded-xl bg-primary-500 text-white font-bold text-xs px-4 py-3 hover:bg-primary-600 transition-colors shadow-md shadow-primary-500/10 cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters {activeTagsCount > 0 && `(${activeTagsCount})`}
          </button>
        </div>
      </div>

      {/* 3. Main Workspace Grid */}
      <div className="flex gap-8 items-start">
        
        {/* Desktop Filter Sidebar */}
        <aside className="hidden md:block w-72 flex-shrink-0 bg-white rounded-2xl border border-neutral-200/60 p-6 sticky top-28 h-[80vh] overflow-y-auto shadow-sm space-y-7">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
            <h3 className="text-sm font-extrabold text-neutral-900 uppercase tracking-widest font-poppins flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-primary-500" />
              Advanced Filters
            </h3>
            {activeTagsCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-[10px] font-bold text-primary-500 hover:text-primary-600 hover:underline"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5 font-poppins leading-none">
              <Layers className="h-3.5 w-3.5" /> Type
            </label>
            <div className="space-y-2">
              {['Plots', 'Villas', 'Apartments'].map((type) => (
                <label key={type} className="flex items-center gap-2.5 text-xs text-neutral-700 cursor-pointer hover:text-primary-500 transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedTypes([...selectedTypes, type]);
                      else setSelectedTypes(selectedTypes.filter((t) => t !== type));
                    }}
                    className="h-4 w-4 rounded border-neutral-300 text-primary-500 focus:ring-primary-500/25"
                  />
                  <span>{type === 'Plots' ? 'Plots / Plotted' : type === 'Villas' ? 'Luxury Villas' : 'Apartments'}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Location Filter */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5 font-poppins leading-none">
              <MapPin className="h-3.5 w-3.5" /> Location
            </label>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {locations.map((loc) => (
                <label key={loc} className="flex items-center gap-2.5 text-xs text-neutral-700 cursor-pointer hover:text-primary-500 transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedLocations.includes(loc)}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedLocations([...selectedLocations, loc]);
                      else setSelectedLocations(selectedLocations.filter((l) => l !== loc));
                    }}
                    className="h-4 w-4 rounded border-neutral-300 text-primary-500 focus:ring-primary-500/25"
                  />
                  <span className="truncate">{loc}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Developers Filter */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5 font-poppins leading-none">
              <Award className="h-3.5 w-3.5" /> Developers
            </label>
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {developers.map((dev) => (
                <label key={dev} className="flex items-center gap-2.5 text-xs text-neutral-700 cursor-pointer hover:text-primary-500 transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedDevelopers.includes(dev)}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedDevelopers([...selectedDevelopers, dev]);
                      else setSelectedDevelopers(selectedDevelopers.filter((d) => d !== dev));
                    }}
                    className="h-4 w-4 rounded border-neutral-300 text-primary-500 focus:ring-primary-500/25"
                  />
                  <span className="truncate">{dev}</span>
                </label>
              ))}
            </div>
          </div>

          {/* BHK Configurations */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5 font-poppins leading-none">
              BHK Config
            </label>
            <div className="space-y-2">
              {['2 BHK', '3 BHK', '4 BHK', '5 BHK'].map((bhk) => (
                <label key={bhk} className="flex items-center gap-2.5 text-xs text-neutral-700 cursor-pointer hover:text-primary-500 transition-colors">
                  <input
                    type="checkbox"
                    checked={selectedBHKs.includes(bhk)}
                    onChange={(e) => {
                      if (e.target.checked) setSelectedBHKs([...selectedBHKs, bhk]);
                      else setSelectedBHKs(selectedBHKs.filter((b) => b !== bhk));
                    }}
                    className="h-4 w-4 rounded border-neutral-300 text-primary-500 focus:ring-primary-500/25"
                  />
                  <span>{bhk}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-4 pt-2 border-t border-neutral-100">
            <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1.5 font-poppins leading-none">
              <IndianRupee className="h-3.5 w-3.5" /> Max Budget
            </label>
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="100000000" // 10 Crore
                step="500000"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                className="w-full h-1 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
              />
              <div className="flex items-center justify-between text-[11px] font-semibold text-neutral-500">
                <span>Any Budget</span>
                <span className="text-primary-500 font-bold">{formatRupee(priceRange.max)}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Listings Display Column */}
        <div className="flex-grow flex flex-col gap-6">
          
          {/* Active filter tags row */}
          {activeTagsCount > 0 && (
            <div className="flex flex-wrap gap-2 items-center bg-primary-50/50 rounded-xl p-3 border border-primary-500/10">
              <span className="text-[10px] font-bold text-primary-500 uppercase tracking-widest">Active Filters:</span>
              
              {selectedTypes.map((t) => (
                <span key={t} className="inline-flex items-center gap-1 rounded-lg bg-white border border-primary-500/15 px-2.5 py-1 text-xs text-neutral-700 shadow-sm">
                  {t}
                  <button onClick={() => removeFilterTag('type', t)} className="text-neutral-400 hover:text-primary-500">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}

              {selectedLocations.map((l) => (
                <span key={l} className="inline-flex items-center gap-1 rounded-lg bg-white border border-primary-500/15 px-2.5 py-1 text-xs text-neutral-700 shadow-sm">
                  {l}
                  <button onClick={() => removeFilterTag('location', l)} className="text-neutral-400 hover:text-primary-500">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}

              {selectedDevelopers.map((d) => (
                <span key={d} className="inline-flex items-center gap-1 rounded-lg bg-white border border-primary-500/15 px-2.5 py-1 text-xs text-neutral-700 shadow-sm">
                  {d}
                  <button onClick={() => removeFilterTag('developer', d)} className="text-neutral-400 hover:text-primary-500">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}

              {selectedBHKs.map((b) => (
                <span key={b} className="inline-flex items-center gap-1 rounded-lg bg-white border border-primary-500/15 px-2.5 py-1 text-xs text-neutral-700 shadow-sm">
                  {b}
                  <button onClick={() => removeFilterTag('bhk', b)} className="text-neutral-400 hover:text-primary-500">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}

              <button
                onClick={clearAllFilters}
                className="text-[10px] font-bold text-primary-500 hover:text-primary-600 hover:underline pl-1 ml-auto"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Counts & Grid container */}
          <div className="flex items-center justify-between text-xs text-neutral-400">
            <span>Showing <strong className="text-neutral-800 font-bold">{filteredProperties.length}</strong> of {initialProperties.length} matches</span>
          </div>

          {filteredProperties.length === 0 ? (
            <div className="flex h-96 flex-col items-center justify-center text-center space-y-4 rounded-2xl border border-dashed border-neutral-300/80 bg-white p-8">
              <div className="rounded-full bg-neutral-50 p-4 text-neutral-400">
                <SlidersHorizontal className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-neutral-800 text-lg">No matching properties found</p>
                <p className="text-xs text-neutral-400 max-w-[280px] leading-relaxed">
                  Try relaxing your criteria, altering the budget range, or clearing search keywords.
                </p>
              </div>
              <button
                onClick={clearAllFilters}
                className="rounded-xl bg-primary-500 px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-primary-600 transition-all cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </div>
          )}

        </div>

      </div>

      {/* 4. Mobile Sliding Filters Sheet */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end md:hidden animate-fade-in">
          {/* overlay */}
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm" onClick={() => setMobileFiltersOpen(false)} />
          
          {/* panel */}
          <div className="relative z-10 flex h-full w-full max-w-sm flex-col bg-brand-cream shadow-2xl border-l border-neutral-100 p-5 overflow-y-auto space-y-6 animate-scale-in">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h3 className="text-sm font-extrabold text-neutral-900 uppercase tracking-widest font-poppins">
                Filters
              </h3>
              <button onClick={() => setMobileFiltersOpen(false)} className="text-neutral-400 hover:text-neutral-900">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Type */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block font-poppins">Type</label>
              <div className="space-y-2">
                {['Plots', 'Villas', 'Apartments'].map((type) => (
                  <label key={type} className="flex items-center gap-2 text-xs text-neutral-700">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type)}
                      onChange={(e) => {
                        if (e.target.checked) setSelectedTypes([...selectedTypes, type]);
                        else setSelectedTypes(selectedTypes.filter((t) => t !== type));
                      }}
                      className="h-4 w-4 rounded border-neutral-300 text-primary-500 focus:ring-primary-500/25"
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block font-poppins">Location</label>
              <div className="space-y-2 max-h-36 overflow-y-auto">
                {locations.map((loc) => (
                  <label key={loc} className="flex items-center gap-2 text-xs text-neutral-700">
                    <input
                      type="checkbox"
                      checked={selectedLocations.includes(loc)}
                      onChange={(e) => {
                        if (e.target.checked) setSelectedLocations([...selectedLocations, loc]);
                        else setSelectedLocations(selectedLocations.filter((l) => l !== loc));
                      }}
                      className="h-4 w-4 rounded border-neutral-300 text-primary-500 focus:ring-primary-500/25"
                    />
                    <span className="truncate">{loc}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* BHK */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block font-poppins">BHK Config</label>
              <div className="space-y-2">
                {['2 BHK', '3 BHK', '4 BHK', '5 BHK'].map((bhk) => (
                  <label key={bhk} className="flex items-center gap-2 text-xs text-neutral-700">
                    <input
                      type="checkbox"
                      checked={selectedBHKs.includes(bhk)}
                      onChange={(e) => {
                        if (e.target.checked) setSelectedBHKs([...selectedBHKs, bhk]);
                        else setSelectedBHKs(selectedBHKs.filter((b) => b !== bhk));
                      }}
                      className="h-4 w-4 rounded border-neutral-300 text-primary-500 focus:ring-primary-500/25"
                    />
                    <span>{bhk}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block font-poppins">Max Budget</label>
              <input
                type="range"
                min="0"
                max="100000000"
                step="500000"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                className="w-full h-1 bg-neutral-200 rounded accent-primary-500"
              />
              <div className="flex items-center justify-between text-[11px] font-bold text-neutral-500">
                <span>Any Budget</span>
                <span className="text-primary-500">{formatRupee(priceRange.max)}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-100 flex gap-3">
              <button
                onClick={clearAllFilters}
                className="flex-1 rounded-xl border border-neutral-200 py-3 text-xs font-bold text-neutral-500 text-center"
              >
                Reset All
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 rounded-xl bg-primary-500 py-3 text-xs font-bold text-white text-center shadow-md shadow-primary-500/10"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
