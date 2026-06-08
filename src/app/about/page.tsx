import Link from 'next/link';
import { Compass, ShieldCheck, Heart, Award, ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'About Red Orange | Real Estate Specialists Bangalore',
  description: 'Learn about Red Orange, East Bangalore’s premium real estate advisors. Vetted properties, direct developer prices, and complete transparency.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      
      {/* 1. Hero Section */}
      <section className="bg-neutral-950 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1920&q=80"
            alt="Bangalore tech hub cityscape"
            className="w-full h-full object-cover opacity-25 scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/40 to-brand-cream" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/10 border border-primary-500/25 px-4 py-1.5 text-xs font-semibold text-primary-400 backdrop-blur-sm">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-poppins text-white">
            About <span className="gradient-text font-black">Red Orange</span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 font-light max-w-2xl mx-auto leading-relaxed">
            We are a curated boutique real estate consultancy. We bridge the gap between premium developers and smart property buyers in Bangalore's most lucrative IT corridors.
          </p>
        </div>
      </section>

      {/* 2. Core Metrics */}
      <section className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm text-center space-y-1 hover:shadow-md transition-shadow">
            <span className="text-3xl sm:text-4xl font-extrabold font-poppins text-primary-500 block">95+</span>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">Active Properties</span>
            <p className="text-[10px] text-neutral-400 font-light mt-1.5 leading-relaxed">Consolidated dynamic database of ready plots, villas, and apartments.</p>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm text-center space-y-1 hover:shadow-md transition-shadow">
            <span className="text-3xl sm:text-4xl font-extrabold font-poppins text-primary-500 block">10+</span>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">Leading Brands</span>
            <p className="text-[10px] text-neutral-400 font-light mt-1.5 leading-relaxed">Direct partner developers ensuring absolute builder-backed guarantees.</p>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm text-center space-y-1 hover:shadow-md transition-shadow">
            <span className="text-3xl sm:text-4xl font-extrabold font-poppins text-primary-500 block">100%</span>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">RERA Approved</span>
            <p className="text-[10px] text-neutral-400 font-light mt-1.5 leading-relaxed">Strict legal vetting, clear approvals, and absolute buyer security.</p>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-100 p-8 shadow-sm text-center space-y-1 hover:shadow-md transition-shadow">
            <span className="text-3xl sm:text-4xl font-extrabold font-poppins text-primary-500 block">3+</span>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest block">Major Hubs</span>
            <p className="text-[10px] text-neutral-400 font-light mt-1.5 leading-relaxed">Hyperfocused operations in Bangalore's East (Sarjapur, Varthur, Bagalur).</p>
          </div>

        </div>
      </section>

      {/* 3. Core Philosophy */}
      <section className="mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-bold text-primary-500 uppercase tracking-widest block">Our Mission</span>
          <h2 className="text-3xl font-extrabold text-neutral-900 font-poppins">
            Absolute Clarity. Smarter Investments.
          </h2>
          <p className="text-sm text-neutral-500 font-light leading-relaxed">
            Bangalore’s real estate landscape is booming, but finding verified properties can be overwhelming. Red Orange was created with one simple ethos: **to make premium properties accessible with absolute transparency**.
          </p>
          <p className="text-sm text-neutral-500 font-light leading-relaxed">
            By parsing directly from curated Excel databases and developer contracts, we ensure you see realistic dimensions, exact approvals, actual budgets, and actual possession dates. No bloated prices, no hidden terms.
          </p>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-500 hover:bg-primary-600 px-6 py-3.5 text-xs font-bold text-white shadow-md hover:shadow-primary-500/25 transition-all hover:scale-102 cursor-pointer"
          >
            Explore Real-Time Listings
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6">
          
          <div className="flex gap-4 p-5 rounded-2xl bg-white border border-neutral-100 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-500 flex-shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-neutral-900 font-poppins">Uncompromising Vetting</h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed mt-1">
                We reject listings that lack BDA, BMRDA, DTCP, or RERA certifications. Our properties represent legal security and clear titles.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-5 rounded-2xl bg-white border border-neutral-100 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-500 flex-shrink-0">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-neutral-900 font-poppins">Local Specialization</h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed mt-1">
                East Bangalore is the IT heartland. We know every sub-road, tech park access point, and developing infrastructure project in Sarjapur, Varthur, and Attibele.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-5 rounded-2xl bg-white border border-neutral-100 shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-500 flex-shrink-0">
              <Heart className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-neutral-900 font-poppins">Direct-to-Buyer pricing</h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed mt-1">
                We represent builder inventories directly. Buyers enjoy pre-launch pricing, group-booking benefits, and transparent negotiation interfaces.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
