import React, { useEffect, useRef } from 'react';
import {
    Modal,
    View,
    Animated,
    Dimensions,
    StyleSheet,
    TouchableOpacity,
    Text,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const { height } = Dimensions.get('window');
const MODAL_HEIGHT = height / 2;

interface BottomCenterModalProps {
    visible: boolean;
    onClose: () => void;
    children?: React.ReactNode;
    text: string;
}

export default function BottomCenterModal({
    visible,
    onClose,
    children,
    text
}: BottomCenterModalProps) {
    const slideAnim = useRef(new Animated.Value(height)).current;

    useEffect(() => {
        if (visible) {
            Animated.spring(slideAnim, {
                toValue: height - MODAL_HEIGHT,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: height,
                duration: 250,
                useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.overlay}>

                <Modal transparent visible={visible} animationType="slide">
                    <View >
                        {/* Backdrop tap-to-close */}
                        <TouchableOpacity
                            style={StyleSheet.absoluteFillObject}
                            activeOpacity={1}
                            onPress={onClose}
                        />

                        <Animated.View
                            style={[
                                styles.modalBox,
                                {
                                    transform: [{ translateY: slideAnim }],
                                },
                            ]}
                        >
                            {/* Header with close */}
                            <View style={styles.header}>
                                <Text style={styles.title}>{text}</Text>
                                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                                    <Ionicons name="close" size={24} color="#6C6F75" />
                                </TouchableOpacity>
                            </View>

                            {/* Modal Body */}
                            <View style={styles.body}>{children}</View>
                        </Animated.View>
                    </View>
                </Modal>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    modalBox: {
        backgroundColor: '#1a1a1a',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        height: MODAL_HEIGHT,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
        flex: 1,
        textTransform: "capitalize"
    },
    closeButton: {
        borderRadius: 5,
        backgroundColor: "#232323",
        padding: 10
    },
    body: {
        flex: 1,
    },
});
