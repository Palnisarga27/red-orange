import Link from 'next/link';
import { readExcelProperties } from '@/lib/properties';
import HomeSearchBar from '@/components/HomeSearchBar';
import PropertyCard from '@/components/PropertyCard';
import { ShieldCheck, Sparkles, HelpCircle, PhoneCall, Compass, CheckCircle } from 'lucide-react';

export const revalidate = 3600; // Cache for 1 hour, or revalidate on API refresh

export default function HomePage() {
  const properties = readExcelProperties();

  // Extract unique locations for the search dropdown
  const uniqueLocations = Array.from(new Set(properties.map((p) => p.location))).sort();

  // Tally counts dynamically
  const plotsCount = properties.filter((p) => p.propertyType === 'Plots').length;
  const villasCount = properties.filter((p) => p.propertyType === 'Villas').length;
  const apartmentsCount = properties.filter((p) => p.propertyType === 'Apartments').length;

  // Select first 6 listings as featured properties
  const featuredProperties = properties.slice(0, 6);

  return (
    <div className="flex flex-col gap-20 pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-neutral-950 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1920&q=80"
            alt="Bangalore green corridor metro"
            className="w-full h-full object-cover opacity-40 scale-102 animate-fade-in"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/40 to-brand-cream" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/10 border border-primary-500/25 px-4 py-1.5 text-xs font-semibold text-primary-500 mb-6 backdrop-blur-md animate-fade-in">
            <Sparkles className="h-3.5 w-3.5" />
            Redefining Luxury Living in East Bangalore
          </span>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-poppins mb-4 animate-fade-in max-w-4xl leading-tight">
            Find Your Perfect Property in <span className="gradient-text font-black">Red Orange</span>
          </h1>

          <p className="text-lg text-neutral-200 font-light max-w-2xl mb-12 animate-fade-in leading-relaxed">
            Discover BDA & RERA approved premium plots, bespoke luxury villas, and elegant apartments in Bangalore's high-growth corridors.
          </p>

          {/* Search Widget */}
          <HomeSearchBar locations={uniqueLocations} />
        </div>
      </section>

      {/* 2. Property Categories Section */}
      <section className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-primary-500 uppercase tracking-widest block">Categories</span>
          <h2 className="mt-1 text-3xl font-extrabold text-neutral-900 font-poppins">
            Explore Curated Property Segments
          </h2>
          <p className="mt-3 text-sm text-neutral-400 font-light">
            Whether you seek custom builds on open land, independent gated villa estates, or high-rise premium complexes, we have you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Plotted Developments */}
          <Link
            href="/properties?type=Plots"
            className="group relative h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 flex flex-col justify-end p-6 border border-neutral-100"
          >
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1600267175161-cfaa72724a18?auto=format&fit=crop&w=800&q=80"
                alt="Plotted development Bangalore"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-900/30 to-transparent" />
            </div>
            <div className="relative z-10">
              <span className="flex h-7 w-fit items-center justify-center rounded-lg bg-emerald-500 text-[10px] font-bold text-white px-2.5 mb-2">
                {plotsCount} Listings
              </span>
              <h3 className="text-xl font-bold text-white font-poppins">Plotted Developments</h3>
              <p className="text-xs text-neutral-300 font-light mt-1">Gated layouts, BMRDA approved, premium roads.</p>
            </div>
          </Link>

          {/* Card 2: Luxury Villas */}
          <Link
            href="/properties?type=Villas"
            className="group relative h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 flex flex-col justify-end p-6 border border-neutral-100"
          >
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80"
                alt="Luxury Villa Bangalore"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-900/30 to-transparent" />
            </div>
            <div className="relative z-10">
              <span className="flex h-7 w-fit items-center justify-center rounded-lg bg-amber-500 text-[10px] font-bold text-white px-2.5 mb-2">
                {villasCount} Listings
              </span>
              <h3 className="text-xl font-bold text-white font-poppins">Luxury Villas</h3>
              <p className="text-xs text-neutral-300 font-light mt-1">Bespoke independent estates, clubhouse, swimming pools.</p>
            </div>
          </Link>

          {/* Card 3: Premium Apartments */}
          <Link
            href="/properties?type=Apartments"
            className="group relative h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 flex flex-col justify-end p-6 border border-neutral-100"
          >
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80"
                alt="Apartments Complex Bangalore"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-900/30 to-transparent" />
            </div>
            <div className="relative z-10">
              <span className="flex h-7 w-fit items-center justify-center rounded-lg bg-sky-500 text-[10px] font-bold text-white px-2.5 mb-2">
                {apartmentsCount} Listings
              </span>
              <h3 className="text-xl font-bold text-white font-poppins">Premium Apartments</h3>
              <p className="text-xs text-neutral-300 font-light mt-1">IT hub access, sky decks, high-rise luxury units.</p>
            </div>
          </Link>

        </div>
      </section>

      {/* 3. Featured Properties Grid */}
      <section className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold text-primary-500 uppercase tracking-widest block">Featured Listings</span>
            <h2 className="mt-1 text-3xl font-extrabold text-neutral-900 font-poppins">
              Handpicked Properties For You
            </h2>
            <p className="mt-2 text-sm text-neutral-400 font-light">
              Explore dynamic listings extracted directly from our database.
            </p>
          </div>
          <Link
            href="/properties"
            className="rounded-xl border border-primary-500/20 bg-primary-50 px-5 py-3 text-sm font-semibold text-primary-600 hover:bg-primary-100 transition-all hover:scale-102 flex items-center justify-center w-full sm:w-fit"
          >
            Explore All Listings ({properties.length})
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((prop) => (
            <PropertyCard key={prop.id} property={prop} />
          ))}
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="bg-neutral-100/50 py-20 border-y border-neutral-200/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-primary-500 uppercase tracking-widest block">Red Orange Advantage</span>
            <h2 className="mt-1 text-3xl font-extrabold text-neutral-900 font-poppins">
              Real Estate with Absolute Transparency
            </h2>
            <p className="mt-3 text-sm text-neutral-400 font-light">
              We eliminate complex standard real estate friction, putting clear details and developer terms first.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-500">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-base text-neutral-900 font-poppins">100% RERA Approved</h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Zero legal uncertainty. Every villa, plot, and flat is fully vetted for active BDA, BMRDA, or RERA approvals.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-500">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-base text-neutral-900 font-poppins">Premium Developers</h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Direct partnerships with the region's elite brands like Abhee, Assetz, Klassik, Manyata, Tattvam, and Icon Homz.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-500">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-base text-neutral-900 font-poppins">Dynamic Data Parsing</h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Our property catalog parses real-time Excel sheets. We display realistic layouts, dimensions, and pricing grids immediately.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 text-center space-y-4 hover:shadow-md transition-shadow">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary-500">
                <PhoneCall className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-base text-neutral-900 font-poppins">Bespoke Support</h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                End-to-end guidance including site tours, transparent pricing tables, home loan advice, and hassle-free registration.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Contact CTA Banner */}
      <section className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-primary-600 to-primary-500 p-8 sm:p-12 md:p-16 shadow-xl shadow-primary-500/10 overflow-hidden text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-10">
          {/* Accent decoration */}
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
          
          <div className="space-y-3.5 z-10 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-poppins leading-tight">
              Ready to Secure Your Ideal Property?
            </h2>
            <p className="text-sm sm:text-base text-primary-50/90 font-light leading-relaxed">
              Connect with our real estate specialists. We provide layout brochures, pricing estimates, and organize site visits at your convenience.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-fit z-10">
            <a
              href="https://wa.me/919876543210?text=Hi%20Red%20Orange%20Team!%20I%20am%20interested%20in%20a%20site%20visit%20for%20your%20Bangalore%20listings.%20Please%20guide%20me."
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-primary-600 shadow-md hover:bg-neutral-50 active:scale-98 transition-all hover:scale-102 w-full sm:w-fit cursor-pointer"
            >
              WhatsApp Consultation
            </a>
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-primary-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-primary-700 active:scale-98 transition-all w-full sm:w-fit cursor-pointer"
            >
              <PhoneCall className="h-4.5 w-4.5" />
              Call +91 98765 43210
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
