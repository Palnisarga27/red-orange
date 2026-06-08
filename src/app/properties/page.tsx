import { readExcelProperties } from '@/lib/properties';
import PropertiesListClient from '@/components/PropertiesListClient';

export const revalidate = 0; // Server-rendered on every request to fetch fresh spreadsheet data

export default function PropertiesPage() {
  const properties = readExcelProperties();

  // Extract unique filter choices
  const locations = Array.from(new Set(properties.map((p) => p.location))).sort();
  const developers = Array.from(new Set(properties.map((p) => p.developer))).sort();

  return (
    <section className="bg-brand-cream min-h-screen">
      <PropertiesListClient
        initialProperties={properties}
        locations={locations}
        developers={developers}
      />
    </section>
  );
}
