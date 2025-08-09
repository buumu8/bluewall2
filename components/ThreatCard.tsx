import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { DetectionResult } from '../utils/bleHeuristics';

export default function ThreatCard({ threat }: { threat: DetectionResult }) {
    return (
        <View style={styles.card}>
            <Text style={styles.threat}>{threat.type}</Text>
            <Text>{threat.message}</Text>
            <Text>MAC: {threat.mac}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 12,
        marginVertical: 6,
        borderRadius: 8,
        backgroundColor: '#ffeaea',
        borderColor: '#ff3b30',
        borderWidth: 1,
    },
    threat: {
        fontWeight: 'bold',
        color: '#c62828',
    },
});
