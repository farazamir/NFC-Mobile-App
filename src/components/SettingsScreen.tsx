import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Switch,
    Linking,
    ScrollView,
    TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Entypo, Feather, FontAwesome, Ionicons, MaterialIcons } from '@expo/vector-icons';
import BottomCenterModal from './DialogBox';
import LanguageSelector from './LanguageSelector';
import Language from '../../assets/images/language.svg'
import Notificaiton from '../../assets/images/notificaiton.svg'
import RecoverPin from '../../assets/images/recover-pin.svg'
import Terms from '../../assets/images/terms.svg'
import Privacy from '../../assets/images/privacy_policy.svg'
import About from '../../assets/images/about.svg'
import Email from '../../assets/images/email.svg'

export default function SettingsScreen() {
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showLanguage, setShowLanguage] = useState(false);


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
                    <TouchableOpacity style={styles.row} onPress={() => setShowLanguage(true)}>
                        <Language />
                        <Text style={styles.rowText}>Languages</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.card}>
                    <View style={styles.row}>
                        <Notificaiton />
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
                    <TouchableOpacity style={styles.row} onPress={() => setShowModal(true)}>
                        <RecoverPin />
                        <Text style={styles.rowText}>Recover My PIN</Text>
                    </TouchableOpacity>
                </View>

                {/* Links */}
                <TouchableOpacity
                    style={styles.linkRow}
                    onPress={() => Linking.openURL('https://vlore.com/terms')}
                >
                    <Terms />
                    <Text style={styles.linkText}>Terms & Conditions</Text>
                    <Entypo name="code" size={16} color="#777" />
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.linkRow}
                    onPress={() => Linking.openURL('https://vlore.com/privacy')}
                >
                    <Privacy />
                    <Text style={styles.linkText}>Privacy Policies</Text>
                    <Entypo name="code" size={16} color="#777" />
                </TouchableOpacity>

                <View style={styles.linkRow}>
                    <About />
                    <Text style={styles.linkText}>About App</Text>
                    <Text style={styles.version}>v1.0.9</Text>
                </View>

                <BottomCenterModal text={"Recover my pin"} visible={showModal} onClose={() => setShowModal(false)} >



                    <Text style={styles.label}>Enter your register email for the PIN.</Text>

                    <View style={styles.inputWrapper}>
                        <Email />
                        <TextInput placeholder="Enter Email" placeholderTextColor="#aaa" style={styles.input} />
                    </View>
                    <View style={styles.pinActionsButton}>

                        <TouchableOpacity style={styles.actionBtn}>
                            <Text style={styles.btnText}>Recover</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionBtn}>
                            <Text style={styles.btnText}>Generate New Pin</Text>
                        </TouchableOpacity>
                    </View>
                </BottomCenterModal>
                <BottomCenterModal text={"Select Language"} visible={showLanguage} onClose={() => setShowLanguage(false)} >
                    <LanguageSelector />
                </BottomCenterModal>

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
    actionBtn: {
        backgroundColor: '#333',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginVertical: 10,
        width: "50%"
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
    },
    pinActionsButton: {
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-between",
        gap: 5
    }
});
