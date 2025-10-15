import { useEffect, useState } from 'react';
import { getUser, getDevice } from '../services/database';

export function useUserDevice() {
  const [user, setUser] = useState(null);
  const [device, setDevice] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const userData = await getUser();
      const deviceData = await getDevice();
      setUser(userData);
      setDevice(deviceData);
    }
    fetchData();
  }, []);

  return { user, device };
}
