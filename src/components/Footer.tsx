import Link from 'next/link';
import { Mail, Phone, MapPin, MessageSquare, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-neutral-300 border-t border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <img
                src="/Logo.svg"
                alt="Red Orange Logo"
                className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
              />
              <span className="text-xl font-bold tracking-tight font-poppins text-white">
                Red<span className="text-primary-500">Orange</span>
              </span>
            </Link>
            <p className="text-sm text-neutral-400 font-light leading-relaxed">
              Elevating the real estate experience across East Bangalore. We curate premium plotted developments, luxury villas, and elite apartments to match your dream lifestyle.
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/919876543210?text=Hi%20Red%20Orange,%20I%20am%20interested%20in%20your%20listings."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center h-10 w-10 rounded-xl bg-neutral-800 hover:bg-emerald-500 hover:text-white transition-all text-neutral-400"
                aria-label="Contact us on WhatsApp"
              >
                <MessageSquare className="h-5 w-5" />
              </a>
              <a
                href="tel:+919876543210"
                className="flex items-center justify-center h-10 w-10 rounded-xl bg-neutral-800 hover:bg-primary-500 hover:text-white transition-all text-neutral-400"
                aria-label="Call us"
              >
                <Phone className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-widest uppercase">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-primary-400 transition-colors flex items-center gap-1 group">
                  Home <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/properties" className="hover:text-primary-400 transition-colors flex items-center gap-1 group">
                  All Properties <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary-400 transition-colors flex items-center gap-1 group">
                  About Us <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-400 transition-colors flex items-center gap-1 group">
                  Contact <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Property Types */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-widest uppercase">Property Categories</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/properties?type=Plots" className="hover:text-primary-400 transition-colors flex items-center gap-1">
                  Plotted Developments
                </Link>
              </li>
              <li>
                <Link href="/properties?type=Villas" className="hover:text-primary-400 transition-colors flex items-center gap-1">
                  Luxury Villas
                </Link>
              </li>
              <li>
                <Link href="/properties?type=Apartments" className="hover:text-primary-400 transition-colors flex items-center gap-1">
                  Premium Apartments
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Office Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-widest uppercase">Head Office</h3>
            <ul className="space-y-3.5 text-sm text-neutral-400">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-primary-400 flex-shrink-0" />
                <span>120, Outer Ring Road, Sarjapur Road Junction, Bangalore, Karnataka 560102</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="h-4.5 w-4.5 text-primary-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="h-4.5 w-4.5 text-primary-400 flex-shrink-0" />
                <a href="mailto:contactus@redorange.co.in" className="hover:text-white transition-colors">contactus@redorange.co.in</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="mt-16 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-light">
          <p>© {currentYear} Red Orange Real Estate. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-neutral-400 transition-colors">RERA Disclaimers</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
