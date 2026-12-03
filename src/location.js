import * as Location from 'expo-location';
import { cities } from './data';
import { placeFor } from './panchangam';

// Krishnagiri district, including Hosur, is checked before the nearest town.
// Hosur is closer to Bengaluru than to Krishnagiri town, but it is in this district.
const DISTRICTS = [
  { id: 'krishnagiri', latMin: 12.17, latMax: 12.85, lonMin: 77.72, lonMax: 78.48 },
];

export function cityFromCoords(lat, lon) {
  const district = DISTRICTS.find(
    (item) => lat >= item.latMin && lat <= item.latMax && lon >= item.lonMin && lon <= item.lonMax,
  );
  if (district) return district.id;
  let best = cities[0].id;
  let bestDistance = Infinity;
  cities.forEach((city) => {
    const place = placeFor(city.id);
    const distance = (place.lat - lat) ** 2 + (place.lon - lon) ** 2;
    if (distance < bestDistance) {
      bestDistance = distance;
      best = city.id;
    }
  });
  return best;
}

export async function readCurrentCity() {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (permission.status !== 'granted') return null;
  const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  return cityFromCoords(position.coords.latitude, position.coords.longitude);
}
