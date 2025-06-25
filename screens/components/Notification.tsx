// screens/NotificationsScreen.tsx
import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import BottomCenterModal from './DialogBox';
import { Ionicons } from '@expo/vector-icons';

const notifications = [
    {
        id: '1',
        message: 'Product #YJA7872 has been set or activate later. Tap on notification to activate or gift it to a friend.',
        time: '23 hours ago',
        clickable: true
    },
    {
        id: '2',
        message: 'Product #YJA7872 has been active. You can check your inventory for more details.',
        time: '23 hours ago',
    },
    {
        id: '3',
        message: 'Your Unique PIN has been sent to your registered email. Make sure to not share this pin with anyone for the security Purposes',
        time: '1 Day ago',
    },
    {
        id: '4',
        message: 'Your Unique PIN has been sent to your registered email. Make sure to not share this pin with anyone for the security Purposes',
        time: '2 Days ago',
    },
    {
        id: '5',
        message: 'Welcome to Viore System you can purchase, Transfer and Enjoy!',
        time: '2 Days ago',
    },
];

export default function NotificationsScreen() {
    const [showModal, setShowModal] = useState(false);

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Notifications</Text>
                <TouchableOpacity>
                    <Text style={styles.markRead}>MARK ALL AS READ</Text>
                </TouchableOpacity>
            </View>
            <BottomCenterModal text={"Activate Now or Gift to a Friend"} visible={showModal} onClose={() => setShowModal(false)} >
                {/* Your children (as shown in your screenshot) */}
                <TouchableOpacity style={styles.actionBtn}>
                    <Text style={styles.btnText}>Activate Now</Text>
                </TouchableOpacity>

                <Text style={styles.orText}>───────  OR  ───────</Text>

                <Text style={styles.label}>Enter the email of the person you want to gift this product.</Text>

                <View style={styles.inputWrapper}>
                    <Ionicons name="mail" size={18} color="#aaa" style={{ marginRight: 8 }} />
                    <TextInput placeholder="Enter Email" placeholderTextColor="#aaa" style={styles.input} />
                </View>

                <TouchableOpacity style={styles.actionBtn}>
                    <Text style={styles.btnText}>Send Gift</Text>
                </TouchableOpacity>
            </BottomCenterModal>

            {/* Notification List */}
            <FlatList
                data={notifications}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingBottom: 20 }}
                renderItem={({ item }) => item.clickable ? (
                    <View style={styles.card}>
                        <Text style={styles.message}>{item.message}</Text>
                        <Text style={styles.time}>{item.time}</Text>
                    </View>
                ) : (
                    <TouchableOpacity style={styles.card} onPress={() => setShowModal(true)}>
                        <Text style={styles.message}>{item.message}</Text>
                        <Text style={styles.time}>{item.time}</Text>
                    </TouchableOpacity>

                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#111',
        paddingHorizontal: 16,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        color: '#fff',
        fontSize: 22,
        fontWeight: '700',
    },
    markRead: {
        color: '#aaa',
        fontSize: 12,
        fontWeight: '600',
    },
    card: {
        backgroundColor: '#1c1c1e',
        borderRadius: 10,
        padding: 12,
        marginBottom: 12,
    },
    message: {
        color: '#e0e0e0',
        fontSize: 14,
        lineHeight: 20,
    },
    time: {
        color: '#777',
        fontSize: 12,
        marginTop: 6,
        textAlign: 'right',
    },
    actionBtn: {
        backgroundColor: '#333',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginVertical: 10,
    },
    btnText: {
        color: '#fff',
        fontWeight: '500',
        fontSize: 16,
    },
    orText: {
        color: '#aaa',
        textAlign: 'center',
        marginVertical: 16,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#2a2a2a',
        borderRadius: 10,
        padding: 12,
        marginBottom: 12,
    },
    input: {
        color: '#fff',
        flex: 1,
    },
    label: {
        color: "white",
        marginBottom: 10
    }
});
