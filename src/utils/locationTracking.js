import Geolocation from '@react-native-community/geolocation';
import { insertLocation, getAllLocations, deleteLocation } from '../services/database';
import { sendLocation } from '../services/api';

export async function captureAndSendLocation(user, device) {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(async (pos) => {
      const loc = {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        altitude: pos.coords.altitude,
        recorded_in: new Date().toISOString(),
      };
      try {
        await sendLocation(user.cpf, device.imei, loc);
        resolve(true);
      } catch {
        await insertLocation(loc);
        resolve(false);
      }
    }, error => {
      reject(error);
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 });
  });
}

export async function resendStoredLocations(user, device) {
  const locations = await getAllLocations();
  for (const loc of locations) {
    try {
      await sendLocation(user.cpf, device.imei, loc);
      await deleteLocation(loc.id);
    } catch (e) {
      // falha ao reenviar, manter o registro
    }
  }
}
