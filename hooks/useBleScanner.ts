// hooks/useBleScanner.ts
import { useEffect, useRef, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';
import { BleManager, Device } from 'react-native-ble-plx';

export function useBleScanner() {
    const [devices, setDevices] = useState<Device[]>([]);
    const [isScanning, setIsScanning] = useState(false);
    const bleManagerRef = useRef(new BleManager());

    useEffect(() => {
        return () => {
            bleManagerRef.current.stopDeviceScan();
            bleManagerRef.current.destroy();
        };
    }, []);

    async function requestPermissions(): Promise<boolean> {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
                PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            ]);
            return (
                granted['android.permission.BLUETOOTH_SCAN'] === PermissionsAndroid.RESULTS.GRANTED &&
                granted['android.permission.BLUETOOTH_CONNECT'] === PermissionsAndroid.RESULTS.GRANTED &&
                granted['android.permission.ACCESS_FINE_LOCATION'] === PermissionsAndroid.RESULTS.GRANTED
            );
        }
        return true; // iOS
    }

    async function startScan() {
        const permissionGranted = await requestPermissions();
        if (!permissionGranted) {
            console.warn('Bluetooth permissions not granted');
            return;
        }

        setDevices([]);
        setIsScanning(true);

        bleManagerRef.current.startDeviceScan(null, null, (error, device) => {
            if (error) {
                console.error('Scan error:', error);
                setIsScanning(false);
                return;
            }

            if (device && device.id && device.rssi !== null &&
                device.rssi > -70 && device.serviceUUIDs) {
                setDevices((prevDevices) => {
                    const exists = prevDevices.find((d) => d.id === device.id);
                    if (!exists) {
                        return [...prevDevices, device];
                    }
                    return prevDevices;
                });
            }
        });
    }

    function stopScan() {
        bleManagerRef.current.stopDeviceScan();
        setIsScanning(false);
    }

    function toggleScanning() {
        if (isScanning) {
            stopScan();
        } else {
            startScan();
        }
    }

    return {
        devices,
        isScanning,
        startScan,
        stopScan,
        toggleScanning,
    };
}
