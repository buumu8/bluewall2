// components/DeviceHeader.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
    no: number | 0;
    id: string | null;
    name: string | null;
    uuid: string | null;
}

export default function DeviceHeader({ no, id, name, uuid }: Props) {
    return (
        <View style={styles.container} key={no}>
            <Text style={styles.id}>{id ?? 'N/A'}</Text>
            <Text style={styles.name}>Device Name : {name ?? 'Unknown'}</Text>
            <Text style={styles.name}>UUID : {uuid ?? 'N/A'}</Text>
            <View
                style={{
                    borderBottomColor: 'black',
                    borderBottomWidth: StyleSheet.hairlineWidth,
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { alignItems: 'stretch', marginBottom: 10 },
    label: { color: '#666', fontFamily: 'Roboto_400Regular', fontSize: 12, textAlign: "left" },
    id: { fontSize: 24, fontWeight: 'bold', color: '#000', marginTop: 5, marginBottom: 5 },
    name: { fontSize: 12, color: '#444', marginBottom: 5 },
    font: { fontFamily: 'Roboto_400Regular', fontSize: 20 },

});
