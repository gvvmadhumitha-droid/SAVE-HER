import { Coordinate } from '@/types';

export const geocode = async (address: string): Promise<Coordinate> => {
  if (
    address.includes(',') &&
    !isNaN(parseFloat(address.split(',')[0]))
  ) {
    const [lat, lon] = address.split(',').map((s) => parseFloat(s.trim()));
    return { lat, lon };
  }
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`;
  const res = await fetch(url, {
    headers: {
      'Accept-Language': 'en',
      'User-Agent': 'SafeHer/1.0',
    },
  });
  const data = await res.json();
  if (!data?.length) throw new Error(`Location not found: ${address}`);
  return {
    lat: parseFloat(data[0].lat),
    lon: parseFloat(data[0].lon),
  };
};

export const fetchOSRM = async (coords: Coordinate[]) => {
  const str = coords.map((c) => `${c.lon},${c.lat}`).join(';');
  const url = `https://router.project-osrm.org/route/v1/driving/${str}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  const data = await res.json();
  const r = data.routes[0];
  return {
    coordinates: r.geometry.coordinates.map(
      (c: [number, number]) => [c[1], c[0]] as [number, number]
    ),
    durationSeconds: r.duration as number,
    time: `${Math.round(r.duration / 60)} min`,
    dist: `${(r.distance / 1000).toFixed(1)} km`,
  };
};

export const fetchRoutes = async (
  originStr: string,
  destStr: string
) => {
  const start = await geocode(originStr);
  const end   = await geocode(destStr);

  const midLon = (start.lon + end.lon) / 2;
  const midLat = (start.lat + end.lat) / 2;
  const dx  = end.lon - start.lon;
  const dy  = end.lat - start.lat;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const offset = 0.015;

  const wp1 = {
    lon: midLon + (-dy / len) * offset,
    lat: midLat + ( dx / len) * offset,
  };
  const wp2 = {
    lon: midLon - (-dy / len) * offset,
    lat: midLat - ( dx / len) * offset,
  };

  const [base, alt1, alt2] = await Promise.all([
    fetchOSRM([start, end]),
    fetchOSRM([start, wp1, end]),
    fetchOSRM([start, wp2, end]),
  ]);

  return {
    routes: [base, alt1, alt2],
    start:  [start.lat, start.lon] as [number, number],
    end:    [end.lat,   end.lon  ] as [number, number],
  };
};
