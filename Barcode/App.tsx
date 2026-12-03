
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  // Kameran käyttöluvat
  const [permission, requestPermission] = useCameraPermissions();

  // Tallennetaan luettu viivakoodi
  const [scannedBarcode, setScannedBarcode] = useState<string | null>(null);

  // Tarkistetaan, latautuuko käyttöoikeus 
  if (!permission) {
    return <View />;
  }

  // Jos lupaa ei ole annettu, pyydetään käyttäjältä lupa
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.permissionText}>
          Sovellus tarvitsee luvan kameran käyttöön.
        </Text>

        <Button
          onPress={requestPermission}
          title="Anna kameran käyttöoikeus"
        />
      </View>
    );
  }

  // Käsitellään luettu viivakoodi
  function handleBarcodeScanned({ data }: { data: string }) {
    setScannedBarcode(data);
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8'],
        }}
        onBarcodeScanned={
          scannedBarcode === null ? handleBarcodeScanned : undefined
        }
      />

      <View style={styles.overlay}>
        <Text style={styles.heading}>
          EAN-viivakoodin lukija
        </Text>

        <Text style={styles.result}>
          {scannedBarcode ?? 'Suuntaa kamera viivakoodiin'}
        </Text>

        {scannedBarcode !== null && (
          <Button
            title="Lue uusi viivakoodi"
            onPress={() => setScannedBarcode(null)}
          />
        )}
      </View>

      <StatusBar style="light" />
    </View>
  );
}

// Tyylit
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    bottom: 60,
    left: 20,
    right: 20,
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 12,
    alignItems: 'center',
  },
  heading: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  result: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  permissionText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
  },
});
