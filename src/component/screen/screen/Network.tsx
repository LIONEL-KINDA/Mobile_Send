import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  NativeModules,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BleManager, Device } from 'react-native-ble-plx';

export default function Network() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const managerRef = useRef<BleManager | null>(null);
  const scanTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Instanciation paresseuse de BleManager pour éviter le crash au chargement du module
  const getBleManager = (): BleManager | null => {
    if (managerRef.current) {
      return managerRef.current;
    }

    if (!NativeModules.BlePlx) {
      return null;
    }

    try {
      managerRef.current = new BleManager();
      return managerRef.current;
    } catch (error) {
      console.error('Erreur initialisation BleManager :', error);
      return null;
    }
  };

  // 1. Demander les permissions sur Android
  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      if (Number(Platform.Version) >= 31) {
        const result = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
        ]);
        return (
          result['android.permission.BLUETOOTH_SCAN'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          result['android.permission.BLUETOOTH_CONNECT'] ===
            PermissionsAndroid.RESULTS.GRANTED
        );
      } else {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      }
    }
    return true; // Sur iOS, la demande est automatique au premier scan
  };

  // 2. Lancer le scan et remplir la liste sans doublons
  const startScan = async () => {
    const manager = getBleManager();
    if (!manager) {
      Alert.alert(
        'Bluetooth indisponible',
        'Le module natif Bluetooth n’est pas encore compilé dans l’application. Recompilez avec : yarn android',
      );
      return;
    }

    const hasPermission = await requestPermissions();
    if (!hasPermission) {
      Alert.alert('Permission requise', 'Permissions Bluetooth refusées');
      return;
    }

    if (scanTimeoutRef.current) {
      clearTimeout(scanTimeoutRef.current);
    }

    setDevices([]); // Réinitialiser la liste
    setIsScanning(true);

    manager.startDeviceScan(null, null, (error, device) => {
      if (error) {
        console.error('Erreur scan :', error);
        setIsScanning(false);
        return;
      }

      if (device) {
        setDevices((prevDevices) => {
          // Vérifier si l'appareil est déjà dans la liste grâce à son ID unique
          const exists = prevDevices.some((d) => d.id === device.id);
          if (!exists) {
            return [...prevDevices, device];
          }
          return prevDevices;
        });
      }
    });

    // Arrêter automatiquement le scan après 10 secondes pour économiser la batterie
    scanTimeoutRef.current = setTimeout(() => {
      manager.stopDeviceScan();
      setIsScanning(false);
    }, 10000);
  };

  // Nettoyer le scan si on quitte l'écran
  useEffect(() => {
    return () => {
      if (scanTimeoutRef.current) {
        clearTimeout(scanTimeoutRef.current);
      }
      if (managerRef.current) {
        managerRef.current.stopDeviceScan();
        managerRef.current.destroy();
        managerRef.current = null;
      }
    };
  }, []);

  // 3. Rendu de chaque élément de la liste
  const renderItem = ({ item }: { item: Device }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => console.log('Appareil sélectionné :', item.id)}
    >
      <Text style={styles.deviceName}>
        {item.name || item.localName || 'Appareil sans nom'}
      </Text>
      <Text style={styles.deviceId}>ID : {item.id}</Text>
      <Text style={styles.rssi}>Signal (RSSI) : {item.rssi} dBm</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, isScanning && styles.buttonDisabled]}
        activeOpacity={0.85}
        onPress={startScan}
        disabled={isScanning}
      >
        <Text style={styles.buttonText}>
          {isScanning ? 'Scan en cours...' : 'Scanner les appareils'}
        </Text>
      </TouchableOpacity>

      <FlatList
        data={devices}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {isScanning ? 'Recherche...' : 'Aucun appareil trouvé.'}
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#f5f5f5',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonDisabled: {
    backgroundColor: '#99c9ff',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  deviceId: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  rssi: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 4,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 30,
  },
});
