import { NextResponse } from 'next/server';
import { readExcelProperties, invalidatePropertiesCache } from '@/lib/properties';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const refresh = searchParams.get('refresh');

    if (refresh === 'true') {
      invalidatePropertiesCache();
    }

    const properties = readExcelProperties();

    // Gather some stats for filters
    const locations = Array.from(new Set(properties.map((p) => p.location)));
    const developers = Array.from(new Set(properties.map((p) => p.developer)));
    const propertyTypes = ['Plots', 'Villas', 'Apartments'];

    return NextResponse.json({
      success: true,
      count: properties.length,
      data: properties,
      filters: {
        locations,
        developers,
        propertyTypes,
      },
    });
  } catch (error: any) {
    console.error('API Error fetching properties:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to retrieve property listings from Excel.',
        error: error.message,
      },
      { status: 500 }
    );
  }
}
