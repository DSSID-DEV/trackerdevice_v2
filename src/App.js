import React, { useEffect, useState } from 'react';
import BackgroundFetch from 'react-native-background-fetch';
import { getUser, getDevice } from './src/services/database';
import { captureAndSendLocation, resendStoredLocations } from './src/utils/locationTracking';
import UserDeviceForm from './src/components/UserDeviceForm';

const App = () => {
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    async function init() {
      await initDB();
      const user = await getUser();
      if (user) setRegistered(true);
    }
    init();
  }, []);

  useEffect(() => {
    if (!registered) return;

    BackgroundFetch.configure({
      minimumFetchInterval: 15, // 15 minutos
      stopOnTerminate: false,
      startOnBoot: true,
      enableHeadless: true,
    }, async (taskId) => {
      const user = await getUser();
      const device = await getDevice();
      if(user && device) {
        await captureAndSendLocation(user, device);
      }
      BackgroundFetch.finish(taskId);
    }, (error) => {
      console.log("Background fetch failed to start", error);
    });

    // Reenvio a cada hora
    const resendInterval = setInterval(async () => {
      const user = await getUser();
      const device = await getDevice();
      if(user && device) {
        await resendStoredLocations(user, device);
      }
    }, 60 * 60 * 1000);

    return () => clearInterval(resendInterval);
  }, [registered]);

  if (!registered) {
    return <UserDeviceForm onSuccess={() => setRegistered(true)} />;
  }

  return null; // app rodando silenciosamente em background
};

export default App;
