// components/StatusCard.tsx
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
    title: string;
    value: string | number;
    icon: string;
}

export default function StatusCard({ title, value, icon }: Props) {

    return (
        <View style={styles.card}>
            {icon == "ble" ?
                <FontAwesome name="bluetooth" size={24} color="black" /> :
                icon == "threats" ? <FontAwesome name="exclamation-triangle" size={24} color="black" /> :
                    icon == "trusts" ? <FontAwesome name="check-circle" size={24} color="black" /> :
                        <FontAwesome name="battery" size={24} color="black" />}
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.value}>{value}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        minWidth: '45%',
        backgroundColor: '#f4f4f4',
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        margin: 6,
    },
    icon: { fontSize: 24 },
    title: { fontSize: 14, fontWeight: '600', marginTop: 6 },
    value: { fontSize: 16, marginTop: 4 },
});
