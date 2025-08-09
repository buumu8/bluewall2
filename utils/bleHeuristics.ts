// utils/bleHeuristics.ts

export interface BleDeviceData {
    id: string; // MAC Address
    name: string | null;
    rssi: number | null;
    manufacturerData?: string;
    serviceUUIDs?: string[];
    timestamp: number;
}

export type ThreatType = 'MAC_RANDOMIZATION' | 'UUID_SPOOFING' | 'UUID_SPOOFING2' | 'BEACON_FLOODING';

export interface DetectionResult {
    mac: string;
    type: ThreatType;
    message: string;
}

export function analyzeBleDevices(devices: BleDeviceData[]): DetectionResult[] {
    const results: DetectionResult[] = [];

    // results.push(...detectMacRandomization(devices));
    results.push(...detectUuidSpoofing(devices));
    results.push(...detectUuidSpoofing2(devices));
    results.push(...detectBeaconFlooding(devices, 5000));

    return results;
}

function detectMacRandomization(devices: BleDeviceData[]): DetectionResult[] {
    const signatureToMacs: Record<string, Set<string>> = {};

    devices.forEach((device) => {
        const signature = device.manufacturerData ?? '';
        if (!signatureToMacs[signature]) {
            signatureToMacs[signature] = new Set();
        }
        signatureToMacs[signature].add(device.id);
    });

    const results: DetectionResult[] = [];
    for (const [signature, macs] of Object.entries(signatureToMacs)) {
        if (macs.size > 1) {
            macs.forEach((mac) => {
                results.push({
                    mac,
                    type: 'MAC_RANDOMIZATION',
                    message: 'Multiple MACs with same manufacturerData signature',
                });
            });
        }
    }
    return results;
}

function detectUuidSpoofing2(devices: BleDeviceData[]): DetectionResult[] {
    const uuidToMacs: Record<string, Set<string>> = {};

    devices.forEach((device) => {
        device.serviceUUIDs?.forEach((uuid) => {
            if (!uuidToMacs[uuid]) {
                uuidToMacs[uuid] = new Set();
            }
            uuidToMacs[uuid].add(device.id);
        });
    });

    const results: DetectionResult[] = [];
    for (const [uuid, macs] of Object.entries(uuidToMacs)) {
        if (macs.size > 1) {
            macs.forEach((mac) => {
                results.push({
                    mac,
                    type: 'UUID_SPOOFING2',
                    message: `UUID ${uuid} seen across many MACs`,
                });
            });
        }
    }

    return results;
}

function detectUuidSpoofing(devices: BleDeviceData[]): DetectionResult[] {
    const uuidToMacs: Record<string, Set<string>> = {};

    devices.forEach((device) => {
        device.serviceUUIDs?.forEach((uuid) => {
            if (!uuidToMacs[uuid]) {
                uuidToMacs[uuid] = new Set();
            }
            uuidToMacs[uuid].add(device.id);
        });
    });

    const results: DetectionResult[] = [];
    for (const [uuid, macs] of Object.entries(uuidToMacs)) {
        if (macs.size > 3) {
            macs.forEach((mac) => {
                results.push({
                    mac,
                    type: 'UUID_SPOOFING',
                    message: `UUID ${uuid} seen across many MACs`,
                });
            });
        }
    }

    return results;
}

function detectBeaconFlooding(devices: BleDeviceData[], threshold: number): DetectionResult[] {
    const macToTimestamps: Record<string, number[]> = {};

    devices.forEach((device) => {
        if (!macToTimestamps[device.id]) {
            macToTimestamps[device.id] = [];
        }
        macToTimestamps[device.id].push(device.timestamp);
    });

    const results: DetectionResult[] = [];
    for (const [mac, timestamps] of Object.entries(macToTimestamps)) {
        if (timestamps.length > threshold) {
            results.push({
                mac,
                type: 'BEACON_FLOODING',
                message: 'Excessive beacons from this MAC address',
            });
        }
    }

    return results;
}
