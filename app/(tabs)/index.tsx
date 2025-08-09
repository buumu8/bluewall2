// app/(tabs)/index.tsx
import {
  Roboto_400Regular
} from "@expo-google-fonts/roboto";
import { useFonts } from '@expo-google-fonts/roboto/useFonts';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useBleScanner } from '../../hooks/useBleScanner';
import { analyzeBleDevices, DetectionResult } from '../../utils/bleHeuristics';

import DeviceHeader from '../../components/DeviceHeader';
import HeuristicCard from '../../components/HeuristicCard';
import StatusCard from '../../components/StatusCard';

export default function HomeScreen() {
  const { devices, isScanning, toggleScanning } = useBleScanner();
  const [threats, setThreats] = useState<DetectionResult[]>([]);

  const lastDevice = devices[devices.length - 1];
  const id = lastDevice?.id ?? null;
  const name = lastDevice?.name ?? null;
  let uuid = null

  if (lastDevice?.serviceUUIDs != undefined) {
    uuid = lastDevice?.serviceUUIDs[0]
  }
  console.log(lastDevice)

  useFonts({
    Roboto_400Regular
  });

  const runAnalysis = () => {
    const formattedDevices = devices.map((d) => ({
      id: d.id,
      name: d.name ?? null,
      rssi: d.rssi ?? null,
      manufacturerData: d.manufacturerData ? d.manufacturerData.toString() : undefined,
      serviceUUIDs: d.serviceUUIDs ?? [],
      timestamp: Date.now(),
    }));

    const results = analyzeBleDevices(formattedDevices);

    setThreats(results);
    console.log(results)
  };

  const isToggleScanning = () => {
    toggleScanning()
  }

  useEffect(() => {
    runAnalysis()
  }, [devices])

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.appTitle}>BlueWall</Text>
      <View style={styles.container}>
        {
          devices.length > 0 ? devices.map((device, i) => {
            let duuid = null

            if (device?.serviceUUIDs != undefined) {
              duuid = device?.serviceUUIDs[0]
            }

            return <DeviceHeader
              no={i}
              id={device.id}
              name={device.name}
              uuid={duuid}
            />
          }) : <DeviceHeader
            no={-1}
            id={id}
            name={name}
            uuid={uuid}
          />
        }
        <TouchableOpacity style={isScanning ? styles.buttonRed : styles.button} onPress={isToggleScanning}>
          <Text style={styles.buttonText}>{isScanning ? 'Stop Scanning' : 'Start Scanning'}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.grid}>
        <StatusCard title="Scanned" value={devices.length} icon="ble" />
        <StatusCard title="Threats" value={threats.length} icon="threats" />
      </View>

      <Text style={styles.sectionTitle}>Detection Heuristics</Text>

      <HeuristicCard
        icon={threats.some(item => item.type === "MAC_RANDOMIZATION") ? "check" : "uncheck"}
        title="MAC Randomization"
        desc=""
        color="#4285F4"
      />
      <HeuristicCard
        icon={threats.some(item => item.type === "UUID_SPOOFING2") ? "check" : "uncheck"}
        title="UUID Spoofing"
        desc={threats.some(item => item.type === "UUID_SPOOFING2") ?
          `There is ${threats.filter(item => item.type === "UUID_SPOOFING2").length} devices with the same UUID` : ""}
        color="#FBBC05"
      />
      <HeuristicCard
        icon={threats.some(item => item.type === "BEACON_FLOODING") ? "check" : "uncheck"}
        title="Beacon Flooding"
        desc=""
        color="#EA4335"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 40,
    paddingHorizontal: 16,
    backgroundColor: '#fefefe',
    fontFamily: "Roboto_400Regular"
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#2f80ed',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 10,
    textAlign: 'center'
  },
  buttonRed: {
    backgroundColor: 'red',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 10,
    textAlign: 'center'
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 22, textAlign: "center" },
  appTitle: { fontSize: 30, textAlign: "center", fontWeight: '600', color: "darkgray", marginBottom: 0, marginTop: 0 }
});
