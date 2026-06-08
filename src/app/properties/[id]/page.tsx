import Link from 'next/link';
import { notFound } from 'next/navigation';
import { readExcelProperties } from '@/lib/properties';
import PropertyGallery from '@/components/PropertyGallery';
import DetailsInquiryForm from '@/components/DetailsInquiryForm';
import DetailsFavoriteButton from '@/components/DetailsFavoriteButton';
import PropertyCard from '@/components/PropertyCard';
import { MapPin, Phone, MessageSquare, ArrowLeft, Calendar, Ruler, Award, ShieldCheck, Home } from 'lucide-react';

interface PageProps {
  params: {
    id: string;
  };
}

export const revalidate = 0; // Dynamic server-side rendering for fresh excel updates

// Generate static metadata based on property details for outstanding SEO
export async function generateMetadata({ params }: PageProps) {
  const properties = readExcelProperties();
  const property = properties.find((p) => p.id === params.id);

  if (!property) {
    return {
      title: 'Property Not Found | Red Orange',
    };
  }

  return {
    title: `${property.developer} ${property.projectName} | Red Orange`,
    description: `Explore details for ${property.projectName} in ${property.location}. Price starts at ${property.priceText}. Fully RERA & ${property.approvals} approved.`,
  };
}

export default function PropertyDetailsPage({ params }: PageProps) {
  const properties = readExcelProperties();
  const property = properties.find((p) => p.id === params.id);

  if (!property) {
    notFound();
  }

  // Pre-fill WhatsApp message text
  const generateWhatsAppLink = () => {
    const text = `Hi Red Orange, I saw the listing for *${property.title}* (${property.propertyType}) in ${property.location} on your website. I would like to receive the brochure, layout plan, and pricing. Let me know when we can arrange a site visit. Thank you!`;
    return `https://wa.me/919876543210?text=${encodeURIComponent(text)}`;
  };

  // Find similar properties (same category or similar location, excluding current one)
  const similarProperties = properties
    .filter((p) => p.id !== property.id && (p.propertyType === property.propertyType || p.location === property.location))
    .slice(0, 3);

  // Generate Google Map iframe URL
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    property.location + ', Bengaluru, Karnataka, India'
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back navigation */}
      <div>
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-primary-500 transition-colors uppercase tracking-widest"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to properties list
        </Link>
      </div>

      {/* Main Grid: 2 Cols Left for Details, 1 Col Right for Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        
        {/* Left main content (2 cols width) */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Header metadata */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-lg bg-primary-100 text-primary-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                {property.propertyType}
              </span>
              {property.approvals && property.approvals.toLowerCase() !== 'nan' && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-neutral-900 px-3 py-1 text-[9px] font-bold text-white uppercase tracking-wider">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  {property.approvals}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold text-primary-500 uppercase tracking-widest block">
                {property.developer}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight font-poppins">
                {property.projectName}
              </h1>
              <div className="flex items-center gap-1.5 text-sm text-neutral-500">
                <MapPin className="h-4 w-4 text-neutral-400" />
                <span>{property.location}, Bangalore, Karnataka</span>
              </div>
            </div>
          </div>

          {/* Premium Gallery Component */}
          <PropertyGallery images={property.images} projectName={property.projectName} />

          {/* Key specs highlight banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-sm text-center space-y-1.5">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-light block">Pricing starting at</span>
              <span className="text-lg font-extrabold text-primary-500 tracking-tight font-poppins">{property.priceText}</span>
            </div>
            
            <div className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-sm text-center space-y-1.5 flex flex-col justify-center">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-light flex items-center gap-1 justify-center">
                <Ruler className="h-3.5 w-3.5" /> Dimensions
              </span>
              <span className="text-sm font-bold text-neutral-800 tracking-tight truncate">{property.dimensions}</span>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-sm text-center space-y-1.5 flex flex-col justify-center">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-light flex items-center gap-1 justify-center">
                <Calendar className="h-3.5 w-3.5" /> Possession
              </span>
              <span className="text-sm font-bold text-neutral-800 tracking-tight truncate">{property.possession}</span>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-sm text-center space-y-1.5 flex flex-col justify-center">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-light flex items-center gap-1 justify-center">
                Land Parcel
              </span>
              <span className="text-sm font-bold text-neutral-800 tracking-tight truncate">{property.landParcel}</span>
            </div>
          </div>

          {/* Full description */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-neutral-900 uppercase tracking-widest font-poppins">
              Project Description
            </h2>
            <div className="text-sm text-neutral-500 font-light leading-relaxed whitespace-pre-line space-y-4">
              {property.description}
            </div>
          </div>

          {/* Details Table */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-neutral-900 uppercase tracking-widest font-poppins">
              Detailed Information
            </h2>
            <div className="overflow-hidden rounded-2xl border border-neutral-150 shadow-sm bg-white">
              <table className="min-w-full divide-y divide-neutral-100 text-xs">
                <tbody className="divide-y divide-neutral-100 text-neutral-700">
                  
                  <tr className="bg-brand-cream/50">
                    <td className="px-5 py-4 font-bold text-neutral-900 w-1/3">Developer</td>
                    <td className="px-5 py-4 font-semibold">{property.developer}</td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-bold text-neutral-900">Project Name</td>
                    <td className="px-5 py-4 font-semibold">{property.projectName}</td>
                  </tr>

                  <tr className="bg-brand-cream/50">
                    <td className="px-5 py-4 font-bold text-neutral-900">Location Corridor</td>
                    <td className="px-5 py-4 font-semibold">{property.location}</td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-bold text-neutral-900">Property Segment</td>
                    <td className="px-5 py-4 font-semibold">{property.rawPropertyType} ({property.propertyType})</td>
                  </tr>

                  <tr className="bg-brand-cream/50">
                    <td className="px-5 py-4 font-bold text-neutral-900">Dimensions / Layout</td>
                    <td className="px-5 py-4 font-semibold">{property.dimensions}</td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-bold text-neutral-900">Estimated Budget</td>
                    <td className="px-5 py-4 font-semibold">{property.priceText}</td>
                  </tr>

                  <tr className="bg-brand-cream/50">
                    <td className="px-5 py-4 font-bold text-neutral-900">Total Development Units</td>
                    <td className="px-5 py-4 font-semibold">{property.totalUnits}</td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-bold text-neutral-900">Target Possession Date</td>
                    <td className="px-5 py-4 font-semibold">{property.possession}</td>
                  </tr>

                  <tr className="bg-brand-cream/50">
                    <td className="px-5 py-4 font-bold text-neutral-900">RERA & Local Approvals</td>
                    <td className="px-5 py-4 font-semibold">{property.approvals}</td>
                  </tr>

                  <tr>
                    <td className="px-5 py-4 font-bold text-neutral-900">Total Land parcel</td>
                    <td className="px-5 py-4 font-semibold">{property.landParcel}</td>
                  </tr>

                  {property.noOfFloors && (
                    <tr className="bg-brand-cream/50">
                      <td className="px-5 py-4 font-bold text-neutral-900">Number of Floors</td>
                      <td className="px-5 py-4 font-semibold">{property.noOfFloors}</td>
                    </tr>
                  )}

                  {property.noOfTowersBlocks && (
                    <tr>
                      <td className="px-5 py-4 font-bold text-neutral-900">Towers / Blocks</td>
                      <td className="px-5 py-4 font-semibold">{property.noOfTowersBlocks}</td>
                    </tr>
                  )}

                  <tr className="bg-brand-cream/50">
                    <td className="px-5 py-4 font-bold text-neutral-900">Brochure Reference</td>
                    <td className="px-5 py-4 font-semibold">{property.brochure || 'Available on request'}</td>
                  </tr>

                </tbody>
              </table>
            </div>
          </div>

          {/* Amenities grid */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-neutral-900 uppercase tracking-widest font-poppins">
              Amenities & Gated Features
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {property.amenities.map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-2.5 rounded-xl border border-neutral-100 bg-white p-3.5 shadow-sm">
                  <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-50 text-emerald-500 flex-shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold text-neutral-700">{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Google Maps embed */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-neutral-900 uppercase tracking-widest font-poppins">
              Geographic Location
            </h2>
            <div className="relative overflow-hidden rounded-2xl border border-neutral-100 h-80 w-full shadow-sm bg-neutral-100">
              <iframe
                title={`Map of ${property.location}`}
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

        </div>

        {/* Sidebar Column (1 col width) */}
        <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-28">
          
          {/* Inquiry form container */}
          <div className="bg-white rounded-2xl border border-neutral-200/60 p-6 shadow-sm space-y-6">
            <div className="text-center space-y-1">
              <h3 className="text-base font-extrabold text-neutral-900 font-poppins">Direct Developer Inquiry</h3>
              <p className="text-[11px] text-neutral-400 font-light">Fill out details below for pricing sheets and brochures.</p>
            </div>
            
            <DetailsInquiryForm
              propertyName={property.projectName}
              developer={property.developer}
              propertyId={property.id}
            />
          </div>

          {/* Immediate Contact Triggers Card */}
          <div className="bg-white rounded-2xl border border-neutral-200/60 p-6 shadow-sm space-y-4">
            <div className="text-center space-y-1">
              <h3 className="text-sm font-extrabold text-neutral-900 font-poppins">Immediate Connect</h3>
              <p className="text-[11px] text-neutral-400 font-light">Need answers instantly? Reach our desk.</p>
            </div>

            <div className="space-y-3">
              {/* WhatsApp preset trigger */}
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-500 hover:bg-emerald-600 py-3 text-xs font-bold text-white shadow-md shadow-emerald-500/10 hover:scale-102 transition-all cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" />
                WhatsApp Brochure Request
              </a>

              {/* Direct Phone Call */}
              <a
                href="tel:+919876543210"
                className="flex items-center justify-center gap-2 w-full rounded-xl border border-primary-500/20 bg-primary-50 hover:bg-primary-100 py-3 text-xs font-bold text-primary-600 hover:scale-102 transition-all cursor-pointer"
              >
                <Phone className="h-4 w-4" />
                Call Agent: +91 98765 43210
              </a>

              {/* Favorites trigger button client component */}
              <DetailsFavoriteButton property={property} />
            </div>
          </div>

        </div>

      </div>

      {/* Similar Listings Section */}
      {similarProperties.length > 0 && (
        <section className="pt-12 border-t border-neutral-200/65 space-y-8">
          <div>
            <span className="text-xs font-bold text-primary-500 uppercase tracking-widest block font-poppins">Recommendations</span>
            <h2 className="text-2xl font-extrabold text-neutral-900 font-poppins mt-1">
              Similar Listings in East Bangalore
            </h2>
            <p className="text-xs text-neutral-400 font-light mt-1">Properties in the same category or location corridor.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {similarProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
