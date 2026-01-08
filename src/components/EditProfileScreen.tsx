import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TextInput,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, FontAwesome, Entypo } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AccountIcon from '../../assets/images/account.svg'
import UserName from '../../assets/images/username.svg'
import Email from '../../assets/images/email.svg'
export default function EditProfileScreen() {
    const [profileImage, setProfileImage] = useState(null);

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            setProfileImage(result.assets[0].uri);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>Edit Profile</Text>
                    <Text style={styles.status}>/ CUS2903{'\n'}ACTIVE</Text>
                </View>

                {/* Profile Image Upload */}
                <View style={styles.profileSection}>
                    <Image
                        source={
                            profileImage
                                ? { uri: profileImage }
                                : require('../../assets/images/v-lapel.png')
                        }
                        style={styles.avatar}
                    />
                    <View>

                        <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
                            <Text style={styles.uploadText}>Upload Image</Text>
                        </TouchableOpacity>
                        <Text style={styles.limitText}>Max. 2MB Limit of file size</Text>
                    </View>
                </View>

                {/* Input Fields */}
                <View style={styles.inputContainer}>
                    <View style={styles.inputWrapper}>
                        <AccountIcon />
                        <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#888" />
                    </View>

                    <View style={styles.inputWrapper}>
                        <UserName />
                        <TextInput style={styles.input} placeholder="Username" placeholderTextColor="#888" />
                    </View>

                    <View style={styles.inputWrapper}>
                        <Email />
                        <TextInput style={styles.input} placeholder="Enter Email" placeholderTextColor="#888" keyboardType="email-address" />
                    </View>

                    <View style={styles.inputWrapper}>
                        <Entypo name="phone" size={18} color="#888" style={styles.icon} />
                        <TextInput style={styles.input} placeholder="Phone (Optional)" placeholderTextColor="#888" keyboardType="phone-pad" />
                    </View>
                </View>

                {/* Save Button */}
                <TouchableOpacity style={styles.saveButton}>
                    <Text style={styles.saveText}>Save Changes</Text>
                </TouchableOpacity>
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
        alignItems: 'center',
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
    profileSection: {
        alignItems: 'center',
        marginBottom: 24,
        flexDirection: "row",
        width: "100%",
        gap: 10
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderColor: '#333',
        borderWidth: 1,
        marginBottom: 12,
    },
    uploadButton: {
        backgroundColor: '#1A1A1A',
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    uploadText: {
        color: '#fff',
        fontWeight: '500',
        fontSize: 14,
    },
    limitText: {
        marginTop: 6,
        fontSize: 12,
        color: '#888',
    },
    inputContainer: {
        width: '100%',
        gap: 14,
        marginBottom: 30,
    },
    inputWrapper: {
        backgroundColor: '#1A1A1A',
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 10,
        paddingHorizontal: 14,
        height: 48,
    },
    input: {
        flex: 1,
        color: '#fff',
        fontSize: 14,
    },
    icon: {
        marginRight: 8,
    },
    saveButton: {
        backgroundColor: '#1A1A1A',
        width: '100%',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
        flexGrow: 1,
        alignSelf: "flex-end",
        verticalAlign: "bottom"
    },
    saveText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },

});
