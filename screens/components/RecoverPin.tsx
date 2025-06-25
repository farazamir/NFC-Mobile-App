// components/RecoverPinModal.tsx
import React, { useState } from 'react';
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
    visible: boolean;
    onClose: () => void;
    onRecover: () => void;
    onGenerate: () => void;
}

export default function RecoverPinModal({
    visible,
    onClose,
    onRecover,
    onGenerate,
}: Props) {
    const [email, setEmail] = useState('');

    return (
        <Modal transparent visible={visible} animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.modal}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.title}>Recover My Pin</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Ionicons name="close" size={20} color="#aaa" />
                        </TouchableOpacity>
                    </View>

                    {/* Description */}
                    <Text style={styles.description}>Enter your register email for the PIN</Text>

                    {/* Email Input */}
                    <View style={styles.inputContainer}>
                        <Ionicons name="mail" size={18} color="#aaa" style={styles.icon} />
                        <TextInput
                            placeholder="Enter Email"
                            placeholderTextColor="#aaa"
                            value={email}
                            onChangeText={setEmail}
                            style={styles.input}
                            keyboardType="email-address"
                        />
                    </View>

                    {/* Buttons */}
                    <View style={styles.buttonRow}>
                        <TouchableOpacity style={styles.button} onPress={onRecover}>
                            <Text style={styles.buttonText}>Recover</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.button} onPress={onGenerate}>
                            <Text style={styles.buttonText}>Generate New PIN</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modal: {
        backgroundColor: '#1b1b1b',
        padding: 20,
        borderRadius: 12,
        width: 320,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    description: {
        color: '#aaa',
        fontSize: 14,
        marginTop: 12,
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        backgroundColor: '#2b2b2b',
        borderRadius: 8,
        paddingHorizontal: 12,
        alignItems: 'center',
        marginBottom: 20,
        height: 45,
    },
    icon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        color: '#fff',
        fontSize: 14,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
    },
    button: {
        backgroundColor: '#222',
        paddingVertical: 12,
        borderRadius: 8,
        flex: 1,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '500',
        fontSize: 14,
    },
});
