import React, { useEffect, useState } from 'react';
import { View, TextInput, Button, Alert, PermissionsAndroid, Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { insertUser, insertDevice } from '../services/database';
import axios from 'axios';

const UserDeviceForm = ({ onSuccess }) => {
  const [name, setName] = useState('');
  const [cpf, setCpf] = useState('');
  const [registration, setRegistration] = useState('');
  const [email, setEmail] = useState('');
  const [imei, setImei] = useState('');
  const [number, setNumber] = useState('');

  useEffect(() => {
    async function getImei() {
      if (Platform.OS === 'android') {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
            {
              title: "Permissão para acessar IMEI",
              message: "O app precisa acessar o IMEI do dispositivo para cadastro"
            }
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            const imeiList = await DeviceInfo.getImei();
            setImei(Array.isArray(imeiList) ? imeiList[0] : imeiList);
          } else {
            Alert.alert('Permissão negada para acessar IMEI');
          }
        } catch (error) {
          Alert.alert('Erro obtendo IMEI', error.message);
        }
      }
    }
    getImei();
  }, []);

  const handleSubmit = async () => {
    if (!name || !cpf || !imei) {
      Alert.alert('Preencha os campos obrigatórios');
      return;
    }
    try {
      await insertUser({ name, cpf, registration, email });
      await insertDevice({ imei, number });
      await axios.post('http://tracker-device.com/users', { name, cpf, registration, email, imei, number });
      Alert.alert('Sucesso', 'Usuário cadastrado com sucesso', [
        { text: 'OK', onPress: () => onSuccess() },
      ]);
    } catch (error) {
      Alert.alert('Erro no cadastro', error.message);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput placeholder="Nome" value={name} onChangeText={setName} />
      <TextInput placeholder="CPF" value={cpf} onChangeText={setCpf} keyboardType="numeric" />
      <TextInput placeholder="Registration" value={registration} onChangeText={setRegistration} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput placeholder="IMEI" value={imei} editable={false} />
      <TextInput placeholder="Número" value={number} onChangeText={setNumber} keyboardType="phone-pad" />
      <Button title="Cadastrar" onPress={handleSubmit} />
    </View>
  );
};

export default UserDeviceForm;
