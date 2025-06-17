import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Switch,
    Linking,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Entypo, Feather, FontAwesome, MaterialIcons } from '@expo/vector-icons';

export default function SettingsScreen() {
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>Settings</Text>
                    <Text style={styles.status}>/ CUS2903{'\n'}ACTIVE</Text>
                </View>

                {/* Setting options */}
                <View style={styles.card}>
                    <View style={styles.row}>
                        <Entypo name="language" size={18} color="#ccc" />
                        <Text style={styles.rowText}>Languages</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.row}>
                        <Feather name="bell" size={18} color="#ccc" />
                        <Text style={styles.rowText}>Notifications</Text>
                        <View style={{ flex: 1 }} />
                        <Switch
                            value={notificationsEnabled}
                            onValueChange={setNotificationsEnabled}
                            thumbColor={notificationsEnabled ? '#D4FF00' : '#444'}
                            trackColor={{ false: '#222', true: '#333' }}
                        />
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.row}>
                        <FontAwesome name="lock" size={18} color="#ccc" />
                        <Text style={styles.rowText}>Recover My PIN</Text>
                    </View>
                </View>

                {/* Links */}
                <TouchableOpacity
                    style={styles.linkRow}
                    onPress={() => Linking.openURL('https://vlore.com/terms')}
                >
                    <MaterialIcons name="article" size={18} color="#ccc" />
                    <Text style={styles.linkText}>Terms & Conditions</Text>
                    <Entypo name="code" size={16} color="#777" />
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.linkRow}
                    onPress={() => Linking.openURL('https://vlore.com/privacy')}
                >
                    <Feather name="user" size={18} color="#ccc" />
                    <Text style={styles.linkText}>Privacy Policies</Text>
                    <Entypo name="code" size={16} color="#777" />
                </TouchableOpacity>

                <View style={styles.linkRow}>
                    <Entypo name="info" size={18} color="#ccc" />
                    <Text style={styles.linkText}>About App</Text>
                    <Text style={styles.version}>v1.0.9</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0A0A',
    },
    content: {
        padding: 20,
    },
    header: {
        width: '100%',
        marginBottom: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    title: {
        fontSize: 24,
        color: '#fff',
        fontWeight: '600',
    },
    status: {
        color: '#aaa',
        fontSize: 12,
        textAlign: 'right',
    },
    card: {
        backgroundColor: '#1A1A1A',
        borderRadius: 12,
        padding: 16,
        marginBottom: 14,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    rowText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '500',
    },
    linkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        gap: 12,
    },
    linkText: {
        color: '#ccc',
        fontSize: 14,
        flex: 1,
    },
    version: {
        color: '#777',
        fontSize: 12,
    },
});
