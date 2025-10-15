import { AppRegistry } from 'react-native';
import BackgroundFetch from 'react-native-background-fetch';
import App from './App';

const headlessTask = async (event) => {
  const taskId = event.taskId;
  try {
    // mesmo processo do fetch para capturar e enviar localização
    // obter user e device do banco e usar captureAndSendLocation
  } finally {
    BackgroundFetch.finish(taskId);
  }
};

BackgroundFetch.registerHeadlessTask(headlessTask);
AppRegistry.registerComponent('trackerdevice', () => App);
