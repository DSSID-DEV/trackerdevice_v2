import axios from 'axios';

const api = axios.create({
  baseURL: 'http://tracker-device.com',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    origin: 'android',
  },
});

export const sendUser = (user) => api.post('/users', user);

export const sendLocation = (cpf, imei, location) => api.post('/coordenates', {
  cpf,
  imei,
  locations: {
    altitude: location.altitude,
    latitude: location.latitude,
    longitude: location.longitude,
    recorded_in: location.recorded_in,
  },
});
