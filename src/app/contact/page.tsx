import ContactFormClient from '@/components/ContactFormClient';
import { Mail, Phone, MapPin, MessageSquare, Clock } from 'lucide-react';

export const metadata = {
  title: 'Contact Red Orange | Real Estate Support Bangalore',
  description: 'Get in touch with Red Orange. Schedule layout visits, request price sheets, or consult with our property specialists in Sarjapur, Bangalore.',
};

export default function ContactPage() {
  const officeEmbedUrl = `https://maps.google.com/maps?q=Sarjapur%20Road%20Outer%20Ring%20Road%20Junction%2C%20Bengaluru%2C%20Karnataka%20560102&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-primary-500 uppercase tracking-widest block">Get In Touch</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight font-poppins">
          Connect With Property Experts
        </h1>
        <p className="text-sm text-neutral-400 font-light leading-relaxed">
          Have questions about plotted dimensions, RERA approvals, or layout maps? We are here to help.
        </p>
      </div>

      {/* Grid: Details Cards Left, Form Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        
        {/* Contact info cards list (1 col width) */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Card 1: Phones */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-5 flex gap-4 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-500 flex-shrink-0">
              <Phone className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-sm text-neutral-900 font-poppins">Call Us</h3>
              <a href="tel:+919876543210" className="text-xs text-neutral-600 font-semibold hover:text-primary-500 transition-colors block">
                +91 98765 43210
              </a>
              <span className="text-[10px] text-neutral-400 font-light block">Mon-Sun: 9:00 AM - 8:00 PM</span>
            </div>
          </div>

          {/* Card 2: Emails */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-5 flex gap-4 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-500 flex-shrink-0">
              <Mail className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-sm text-neutral-900 font-poppins">Email Support</h3>
              <a href="mailto:contactus@redorange.co.in" className="text-xs text-neutral-600 font-semibold hover:text-primary-500 transition-colors block">
                contactus@redorange.co.in
              </a>
            </div>
          </div>

          {/* Card 3: Address */}
          <div className="bg-white rounded-2xl border border-neutral-100 p-5 flex gap-4 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-500 flex-shrink-0">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-sm text-neutral-900 font-poppins">Headquarters</h3>
              <p className="text-xs text-neutral-500 font-light leading-relaxed">
                120, Outer Ring Road,<br />
                Sarjapur Road Junction,<br />
                Bangalore, Karnataka 560102
              </p>
            </div>
          </div>

          {/* Card 4: WhatsApp Widget */}
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200/40 p-5 space-y-4">
            <div className="flex gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 flex-shrink-0">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-sm text-neutral-900 font-poppins">WhatsApp Support</h3>
                <span className="text-xs text-neutral-600 font-light leading-relaxed">
                  Chat with our layout executives immediately for brochure PDFs.
                </span>
              </div>
            </div>
            <a
              href="https://wa.me/919876543210?text=Hi%20Red%20Orange,%20I%2520need%2520brochure%2520information%2520for%2520your%2520properties."
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 py-2.5 text-xs font-bold text-white shadow-sm hover:scale-102 transition-all cursor-pointer"
            >
              Start Chatting
            </a>
          </div>

        </div>

        {/* Contact Form right (2 cols width) */}
        <div className="lg:col-span-2">
          <ContactFormClient />
        </div>

      </div>

      {/* Head Office Map Embed */}
      <div className="space-y-4 pt-6">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-lg font-bold text-neutral-900 uppercase tracking-widest font-poppins">
            Office Location Map
          </h2>
          <p className="text-[11px] text-neutral-400 font-light">Locate our head office in Bangalore for a physical consultation.</p>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-neutral-100 h-96 w-full shadow-sm bg-neutral-100">
          <iframe
            title="Red Orange Headquarters Map Location"
            src={officeEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>

    </div>
  );
}
