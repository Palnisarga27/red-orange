import path from 'path';
import fs from 'fs';
import * as XLSX from 'xlsx';

export interface Property {
  id: string;
  slNo: number;
  developer: string;
  projectName: string;
  title: string;
  location: string;
  propertyType: 'Plots' | 'Villas' | 'Apartments';
  rawPropertyType: string;
  dimensions: string;
  budgetRaw: string;
  priceMin: number; // in Rupees for sorting/filtering
  priceMax: number; // in Rupees for sorting/filtering
  priceText: string;
  totalUnits: string;
  possession: string;
  possessionYear: number;
  approvals: string;
  landParcel: string;
  brochure: string;
  noOfFloors?: string;
  noOfTowersBlocks?: string;
  configurations?: string;
  images: string[];
  description: string;
  amenities: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

// Visual premium Unsplash photos for each category (aligned to Bangalore / high-end local estates)
const PLOTS_IMAGES = [
  'https://images.unsplash.com/photo-1600267175161-cfaa72724a18?auto=format&fit=crop&w=1200&q=80', // Tree-lined road like IIM Bangalore
  'https://images.unsplash.com/photo-1590766948510-449e75c6020c?auto=format&fit=crop&w=1200&q=80', // Lalbagh style green canopy
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80', // Premium open layout grass
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80', // Natural lush forest landscape
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80', // Green plot fields
];

const VILLAS_IMAGES = [
  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80', // Taj West End pool and private villa feel
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80', // Modern villa exterior
  'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80', // Premium independent villa with pool
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', // Elegant contemporary custom home
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', // Luxury villa facade
];

const APARTMENTS_IMAGES = [
  'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80', // Bangalore high-rise tech corridor night view
  'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=80', // Modern high-rise apartment skyline
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80', // Premium high-rise flats
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80', // Luxury flat interior
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80', // Premium building exterior
];

// Helper to parse Indian budget strings (e.g. "84 L Onwards", "1.71-2.72 Cr", "1.75 Cr - 2.5 Cr")
function parsePriceRange(priceStr: string | null | undefined): { minPrice: number; maxPrice: number } {
  if (!priceStr || typeof priceStr !== 'string' || priceStr.toLowerCase().includes('nan') || priceStr.trim() === '') {
    return { minPrice: 0, maxPrice: 0 };
  }

  // Remove currency symbols, commas, and trim
  const cleanStr = priceStr.replace(/[₹,]/g, '').trim().toLowerCase();

  const parseSinglePrice = (str: string): number => {
    // Extract numerical part
    const match = str.match(/[\d.]+/);
    if (!match) return 0;
    const num = parseFloat(match[0]);
    if (isNaN(num)) return 0;

    if (str.includes('cr') || str.includes('crore')) {
      return num * 10000000; // 1 Crore = 10,000,000
    }
    if (str.includes('l') || str.includes('lakh')) {
      return num * 100000; // 1 Lakh = 100,000
    }
    if (str.includes('k') || str.includes('thousand')) {
      return num * 1000;
    }
    return num;
  };

  // Check if it's a range (separated by "-", "–", "—", "to")
  const parts = cleanStr.split(/[-–—to]/).map(p => p.trim());
  if (parts.length === 2) {
    let minText = parts[0];
    let maxText = parts[1];

    // If max has "cr" or "l" but min doesn't, copy unit to min
    if ((maxText.includes('cr') || maxText.includes('crore')) && !minText.includes('cr') && !minText.includes('l')) {
      minText += ' cr';
    } else if ((maxText.includes('l') || maxText.includes('lakh')) && !minText.includes('cr') && !minText.includes('l')) {
      minText += ' l';
    }

    return {
      minPrice: parseSinglePrice(minText),
      maxPrice: parseSinglePrice(maxText),
    };
  } else {
    // Single value
    const val = parseSinglePrice(cleanStr);
    return {
      minPrice: val,
      maxPrice: val,
    };
  }
}

// Helper to format possession year
function formatPossession(pos: any): { possessionText: string; possessionYear: number } {
  if (!pos) return { possessionText: 'Contact for Date', possessionYear: 2028 };
  
  if (pos instanceof Date && !isNaN(pos.getTime())) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return {
      possessionText: `${months[pos.getMonth()]} ${pos.getFullYear()}`,
      possessionYear: pos.getFullYear(),
    };
  }

  if (typeof pos === 'number') {
    return {
      possessionText: pos.toString(),
      possessionYear: pos,
    };
  }

  const posStr = String(pos).trim();
  if (posStr.toLowerCase() === 'nan' || posStr === '') {
    return { possessionText: 'Contact for Date', possessionYear: 2028 };
  }

  if (posStr.toLowerCase() === 'ready to move') {
    return { possessionText: 'Ready To Move', possessionYear: 2025 };
  }

  // Check if it's a date string like "2026-12-27 00:00:00"
  if (posStr.includes('-') || posStr.includes('/')) {
    const d = new Date(posStr);
    if (!isNaN(d.getTime())) {
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return {
        possessionText: `${months[d.getMonth()]} ${d.getFullYear()}`,
        possessionYear: d.getFullYear(),
      };
    }
  }

  // Extract a 4 digit year from string if present
  const yearMatch = posStr.match(/\b(202\d|203\d)\b/);
  const fallbackYear = yearMatch ? parseInt(yearMatch[0]) : 2027;

  return {
    possessionText: posStr,
    possessionYear: fallbackYear,
  };
}

// Injects representative latitude and longitude in Sarjapur / Bangalore area for mockup maps
function getMockCoordinates(location: string): { lat: number; lng: number } {
  const loc = location.toLowerCase();
  // Base coordinates around Sarjapura
  let baseLat = 12.8606;
  let baseLng = 77.7854;

  if (loc.includes('bagalur')) {
    baseLat = 12.9467;
    baseLng = 77.8344;
  } else if (loc.includes('choodasandra')) {
    baseLat = 12.8797;
    baseLng = 77.6791;
  } else if (loc.includes('varthur')) {
    baseLat = 12.9392;
    baseLng = 77.7473;
  } else if (loc.includes('attibele')) {
    baseLat = 12.7781;
    baseLng = 77.7719;
  } else if (loc.includes('gunjur') || loc.includes('mugalur')) {
    baseLat = 12.9154;
    baseLng = 77.7612;
  } else if (loc.includes('chikkatirupathi')) {
    baseLat = 12.9995;
    baseLng = 77.8687;
  } else if (loc.includes('jigala')) {
    baseLat = 12.8214;
    baseLng = 77.7761;
  } else if (loc.includes('chambenahalli')) {
    baseLat = 12.8809;
    baseLng = 77.7431;
  }

  // Add small random offset so markers don't overlap perfectly
  const hash = location.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const latOffset = ((hash % 100) - 50) / 10000;
  const lngOffset = (((hash * 17) % 100) - 50) / 10000;

  return {
    lat: baseLat + latOffset,
    lng: baseLng + lngOffset,
  };
}

// Generate premium descriptions
function generateDescription(
  developer: string,
  projectName: string,
  location: string,
  type: string,
  dimensions: string,
  parcel: string
): string {
  const parcelText = parcel && parcel.toLowerCase() !== 'nan' ? ` spanning over a massive ${parcel} landscape` : '';
  const dimText = dimensions && dimensions.toLowerCase() !== 'nan' ? ` with beautifully designed dimensions of ${dimensions}` : '';
  
  return `Welcome to ${projectName}, a premium ${type.toLowerCase()} by the renowned ${developer}. Located in the highly sought-after, rapidly evolving hub of ${location}, Bangalore, this project offers an elite standard of living combined with excellent capital growth potential.

Designed to maximize spatial efficiency and natural illumination, ${projectName}${parcelText} provides a perfect blend of community-focused living and private, serene sanctuaries. Residents will enjoy immediate connectivity to IT parks, prestigious schools, top-tier healthcare centers, and high-street retail zones. Whether you are looking to build your dream custom home${dimText} or securing an exceptional high-yielding real estate investment, ${projectName} by ${developer} is an unparalleled residential offering.`;
}

// Dynamically generate category-appropriate amenities
function getAmenities(type: string): string[] {
  if (type === 'Plots') {
    return [
      'Gated Community',
      '24/7 Premium Security',
      'Wide Blacktop Roads',
      'Underground Electricity',
      'Underground Water Supply',
      'Sewage Treatment Plant',
      'LED Street Lights',
      'Lush Landscaped Parks',
      'Grand Entrance Arch',
      'Water Harvesting System',
    ];
  } else if (type === 'Villas') {
    return [
      'Private Lush Garden',
      'Exclusive Swimming Pool',
      'Ultra-Modern Clubhouse',
      'Fully Equipped Gymnasium',
      'Gated Community security',
      '24/7 Smart Surveillance',
      '100% Power Backup',
      'Kids Play Area',
      'Sleek Jogging Track',
      'Visitor Car Parking',
    ];
  } else {
    return [
      'Infinity Swimming Pool',
      'Sleek High-Tech Gymnasium',
      'Grand Multipurpose Clubhouse',
      'High-Speed Lifts',
      '24/7 Security & Intercom',
      'Lush Rooftop Garden',
      'Centralised Power Backup',
      'Indoor Games Room',
      'Rainwater Harvesting',
      'Dedicated Play Zone',
    ];
  }
}

// Global cache to prevent repeated Excel file reads in dev
let propertiesCache: Property[] | null = null;

export function readExcelProperties(): Property[] {
  if (propertiesCache) {
    return propertiesCache;
  }

  try {
    const excelPath = path.join(process.cwd(), 'Red orange.xlsx');
    
    if (!fs.existsSync(excelPath)) {
      console.warn(`Excel file not found at ${excelPath}. Returning empty array.`);
      return [];
    }

    const fileBuffer = fs.readFileSync(excelPath);
    const workbook = XLSX.read(fileBuffer, { type: 'buffer', cellDates: true });
    const unifiedProperties: Property[] = [];

    // Parse 'plots' sheet
    if (workbook.SheetNames.includes('plots')) {
      const sheet = workbook.Sheets['plots'];
      const rawRows: any[] = XLSX.utils.sheet_to_json(sheet);
      
      rawRows.forEach((row) => {
        const slNo = row['Sl.no'] || row['Sl.No'] || 0;
        if (!slNo || !row['Project Name']) return; // skip empty rows

        const dev = String(row['Developer'] || 'Premium Developer').trim();
        const proj = String(row['Project Name']).trim();
        const loc = String(row['Location'] || 'Sarjapur, Bangalore').trim();
        const budgetStr = String(row['budget'] || '').trim();
        const dims = String(row['Dimensions'] || '30x40, 30x50 Sq.ft').trim();
        const { minPrice, maxPrice } = parsePriceRange(budgetStr);
        const { possessionText, possessionYear } = formatPossession(row['posession'] || row['possession']);
        const land = String(row['land parcel'] || '').trim();
        const approvals = String(row['approvals'] || 'RERA & Local Body Approved').trim();
        
        // Select custom images
        const idx = slNo % PLOTS_IMAGES.length;
        const images = [
          PLOTS_IMAGES[idx],
          PLOTS_IMAGES[(idx + 1) % PLOTS_IMAGES.length],
          PLOTS_IMAGES[(idx + 2) % PLOTS_IMAGES.length],
        ];

        unifiedProperties.push({
          id: `plots-${slNo}`,
          slNo: Number(slNo),
          developer: dev,
          projectName: proj,
          title: `${dev} ${proj}`,
          location: loc,
          propertyType: 'Plots',
          rawPropertyType: String(row['Property Type'] || 'Plotted Development').trim(),
          dimensions: dims,
          budgetRaw: budgetStr,
          priceMin: minPrice,
          priceMax: maxPrice,
          priceText: minPrice > 0 ? (maxPrice > minPrice ? `₹${budgetStr}` : `₹${budgetStr}`) : 'Contact for Price',
          totalUnits: String(row['Total Units'] || 'Premium Units').trim(),
          possession: possessionText,
          possessionYear,
          approvals,
          landParcel: land && land.toLowerCase() !== 'nan' ? land : 'Premium Parcel',
          brochure: String(row['Brochure & Cs'] || '').trim(),
          images,
          description: generateDescription(dev, proj, loc, 'Plots', dims, land),
          amenities: getAmenities('Plots'),
          coordinates: getMockCoordinates(loc),
        });
      });
    }

    // Parse 'villas' sheet
    if (workbook.SheetNames.includes('villas')) {
      const sheet = workbook.Sheets['villas'];
      const rawRows: any[] = XLSX.utils.sheet_to_json(sheet);
      
      rawRows.forEach((row) => {
        const slNo = row['Sl.no'] || row['Sl.No'] || 0;
        if (!slNo || !row['Project Name']) return;

        const dev = String(row['Developer'] || 'Premium Developer').trim();
        const proj = String(row['Project Name']).trim();
        const loc = String(row['Location'] || 'Sarjapur, Bangalore').trim();
        const budgetStr = String(row['budget'] || '').trim();
        const configs = String(row['Units'] || '3-4 BHK').trim();
        const { minPrice, maxPrice } = parsePriceRange(budgetStr);
        const { possessionText, possessionYear } = formatPossession(row['Target Posession'] || row['Target possession'] || row['Rera Posession']);
        const land = String(row['land parcel'] || '').trim();
        const approvals = String(row['approvals'] || 'RERA & Local Body Approved').trim();
        const floors = String(row['no of floors'] || 'G+1').trim();

        const idx = slNo % VILLAS_IMAGES.length;
        const images = [
          VILLAS_IMAGES[idx],
          VILLAS_IMAGES[(idx + 1) % VILLAS_IMAGES.length],
          VILLAS_IMAGES[(idx + 2) % VILLAS_IMAGES.length],
        ];

        unifiedProperties.push({
          id: `villas-${slNo}`,
          slNo: Number(slNo),
          developer: dev,
          projectName: proj,
          title: `${dev} ${proj}`,
          location: loc,
          propertyType: 'Villas',
          rawPropertyType: String(row['Property Type'] || 'Luxury Villas').trim(),
          dimensions: configs,
          budgetRaw: budgetStr,
          priceMin: minPrice,
          priceMax: maxPrice,
          priceText: minPrice > 0 ? `₹${budgetStr}` : 'Contact for Price',
          totalUnits: String(row['Total Units'] || 'Premium Villas').trim(),
          possession: possessionText,
          possessionYear,
          approvals,
          landParcel: land && land.toLowerCase() !== 'nan' ? land : 'Boutique Community',
          brochure: String(row['Brochure & Cs'] || '').trim(),
          noOfFloors: floors,
          images,
          description: generateDescription(dev, proj, loc, 'Luxury Villas', configs, land),
          amenities: getAmenities('Villas'),
          coordinates: getMockCoordinates(loc),
        });
      });
    }

    // Parse 'Appartments' sheet
    if (workbook.SheetNames.includes('Appartments')) {
      const sheet = workbook.Sheets['Appartments'];
      const rawRows: any[] = XLSX.utils.sheet_to_json(sheet);
      
      rawRows.forEach((row) => {
        const slNo = row['Sl.no'] || row['Sl.No'] || 0;
        if (!slNo || !row['Project Name']) return;

        const dev = String(row['Developer'] || 'Premium Developer').trim();
        const proj = String(row['Project Name']).trim();
        const loc = String(row['Location'] || 'Sarjapur, Bangalore').trim();
        
        // Handle double budget keys (capital 'Budget' and lowercase 'budget')
        const budgetStr = String(row['budget'] || row['Budget'] || '').trim();
        const configs = String(row['Configurations'] || '2-3 BHK').trim();
        const { minPrice, maxPrice } = parsePriceRange(budgetStr);
        const { possessionText, possessionYear } = formatPossession(row['Target posession'] || row['Target Posession'] || row['Rera Posession']);
        const land = String(row['land parcel'] || '').trim();
        const approvals = String(row['approvals'] || 'RERA Approved').trim();
        const floors = String(row['no of floors'] || 'G+10').trim();
        const towers = String(row['No of Towers/ Blocks'] || '').trim();

        const idx = slNo % APARTMENTS_IMAGES.length;
        const images = [
          APARTMENTS_IMAGES[idx],
          APARTMENTS_IMAGES[(idx + 1) % APARTMENTS_IMAGES.length],
          APARTMENTS_IMAGES[(idx + 2) % APARTMENTS_IMAGES.length],
        ];

        unifiedProperties.push({
          id: `apartments-${slNo}`,
          slNo: Number(slNo),
          developer: dev,
          projectName: proj,
          title: `${dev} ${proj}`,
          location: loc,
          propertyType: 'Apartments',
          rawPropertyType: String(row['Property Type'] || 'Apartments').trim(),
          dimensions: configs,
          budgetRaw: budgetStr,
          priceMin: minPrice,
          priceMax: maxPrice,
          priceText: minPrice > 0 ? `₹${budgetStr}` : 'Contact for Price',
          totalUnits: String(row['Total Units'] || 'Premium Residences').trim(),
          possession: possessionText,
          possessionYear,
          approvals,
          landParcel: land && land.toLowerCase() !== 'nan' ? land : 'Premium Gated G+ floors',
          brochure: String(row['Brochure & Cs'] || '').trim(),
          noOfFloors: floors,
          noOfTowersBlocks: towers && towers.toLowerCase() !== 'nan' ? towers : undefined,
          images,
          description: generateDescription(dev, proj, loc, 'Apartments', configs, land),
          amenities: getAmenities('Apartments'),
          coordinates: getMockCoordinates(loc),
        });
      });
    }

    propertiesCache = unifiedProperties;
    console.log(`Successfully parsed Excel! Consolidated ${unifiedProperties.length} total properties.`);
    return unifiedProperties;
  } catch (error) {
    console.error('Error reading Excel spreadsheet properties:', error);
    return [];
  }
}

// Invalidate cache and reload Excel (useful for user updates)
export function invalidatePropertiesCache() {
  propertiesCache = null;
}
