import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Device } from 'react-native-ble-plx';

export default function DeviceCard({ device }: { device: Device }) {
    return (
        <View style={styles.card}>
            <Text style={styles.name}>{device.name || device.localName || 'Unknown'}</Text>
            <Text>ID: {device.id}</Text>
            <Text>RSSI: {device.rssi ?? 'N/A'}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 12,
        marginVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        backgroundColor: '#f9f9f9',
    },
    name: {
        fontWeight: 'bold',
        fontSize: 16,
    },
});
