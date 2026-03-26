export interface GeocodingResult {
  displayName: string;
  lat: number;
  lon: number;
  city: string;
  country: string;
}

export async function geocodeCity(query: string): Promise<GeocodingResult[]> {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5&addressdetails=1`;
  const res = await fetch(url, {
    headers: {
      "Accept-Language": "en",
      "User-Agent": "TerraInk-Custom-Poster/1.0",
    },
  });

  if (!res.ok) throw new Error("Geocoding failed");

  const data = (await res.json()) as Array<{
    display_name: string;
    lat: string;
    lon: string;
    address?: {
      city?: string;
      town?: string;
      village?: string;
      country?: string;
    };
  }>;

  return data.map((item) => ({
    displayName: item.display_name,
    lat: parseFloat(item.lat),
    lon: parseFloat(item.lon),
    city: item.address?.city ?? item.address?.town ?? item.address?.village ?? query,
    country: item.address?.country ?? "",
  }));
}
