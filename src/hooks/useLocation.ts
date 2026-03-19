import { useState } from 'react';
import * as Location from 'expo-location';

export const useLocation = () => {
  const [coords,  setCoords]  = useState<[number, number] | null>(null);
  const [error,   setError]   = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const requestLocation = async () => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Location permission denied');
        return;
      }
      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setCoords([loc.coords.latitude, loc.coords.longitude]);
    } catch {
      setError('Could not get location');
    } finally {
      setLoading(false);
    }
  };

  return { coords, error, loading, requestLocation };
};
