// components/HeuristicCard.tsx
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
    icon: string;
    title: string;
    desc: string;
    color: string;
}

export default function HeuristicCard({ icon, title, desc, color }: Props) {
    return (
        <View style={[icon == "check" ? styles.cardRed : styles.card, { borderLeftColor: color }]}>{
            icon == "check" ? <FontAwesome style={styles.icon} name="check-square-o" size={24} color="red" /> :
                <FontAwesome style={styles.icon} name="square-o" size={24} color="black" />}
            <View style={styles.textContainer}>
                {icon == "check" ? <Text style={styles.titleRed}>{title}</Text> : <Text style={styles.title}>{title}</Text>}
                <Text style={styles.subTitle}>{desc}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        padding: 12,
        marginVertical: 3,
        backgroundColor: '#fff',
        borderLeftWidth: 5,
        borderRadius: 8,
        alignItems: 'center',
        shadowColor: '#ccc',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    cardRed: {
        flexDirection: 'row',
        padding: 12,
        marginVertical: 3,
        backgroundColor: '#FF7F7F',
        borderLeftWidth: 5,
        borderRadius: 8,
        alignItems: 'center',
        shadowColor: '#ccc',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    icon: { fontSize: 24, marginRight: 12 },
    textContainer: { flex: 1 },
    title: { fontWeight: 'bold', fontSize: 16 },
    titleRed: { fontWeight: 'bold', fontSize: 16, color: "red" },
    subTitle: { fontWeight: 'normal', fontSize: 12, color: "gray" },
});
