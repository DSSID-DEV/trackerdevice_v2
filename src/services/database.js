import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase(
  { name: 'trackerdevice.db', location: 'default' },
  () => { console.log('Database opened'); },
  err => { console.log('DB Error: ', err); }
);

export const initDB = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS User (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        cpf TEXT UNIQUE,
        registration TEXT,
        email TEXT
      );`
    );
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS Devices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        imei TEXT UNIQUE,
        number TEXT
      );`
    );
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS Locations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        latitude REAL,
        longitude REAL,
        altitude REAL,
        recorded_in TEXT
      );`
    );
  });
};

export const insertUser = (user) => {
  const { name, cpf, registration, email } = user;
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO User (name, cpf, registration, email) VALUES (?, ?, ?, ?)',
        [name, cpf, registration, email],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export const insertDevice = (device) => {
  const { imei, number } = device;
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO Devices (imei, number) VALUES (?, ?)',
        [imei, number],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export const insertLocation = (location) => {
  const { latitude, longitude, altitude, recorded_in } = location;
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO Locations (latitude, longitude, altitude, recorded_in) VALUES (?, ?, ?, ?)',
        [latitude, longitude, altitude, recorded_in],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export const getUser = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM User LIMIT 1',
        [],
        (_, result) => resolve(result.rows.item(0)),
        (_, error) => reject(error)
      );
    });
  });
};

export const getDevice = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM Devices LIMIT 1',
        [],
        (_, result) => resolve(result.rows.item(0)),
        (_, error) => reject(error)
      );
    });
  });
};

export const getAllLocations = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM Locations',
        [],
        (_, result) => {
          let locations = [];
          for (let i = 0; i < result.rows.length; i++) {
            locations.push(result.rows.item(i));
          }
          resolve(locations);
        },
        (_, error) => reject(error)
      );
    });
  });
};

export const deleteLocation = (id) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'DELETE FROM Locations WHERE id = ?',
        [id],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export default db;
