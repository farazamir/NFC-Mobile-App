import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Pressable,
  Linking,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AntDesign, Entypo } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export default function WelcomeScreen() {
  const navigation = useNavigation();

  const handleSignIn = (provider: string) => {
    console.log(`Sign in with ${provider}`);
    navigation.navigate('MainApp' as never);
  };

  const handleTermsPress = () => {
    Linking.openURL('https://vlore.com/terms');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <ScrollView contentContainerStyle={styles.scrollContainer}>


        <Image source={require("../../assets/images/welcome.png")} />

        {/* Code snippet */}
        <View style={styles.codeContainer}>
          <Text style={styles.codeText}>{'>_'}code: 0xVLR</Text>
          <Text style={styles.codeText}>{'>_'}status: synced</Text>
          <Text style={styles.codeHighlight}>{'>_'}welcome to the phygital era</Text>
        </View>

        {/* Sign-in buttons */}
        <View style={styles.signInContainer}>
          <TouchableOpacity style={styles.signInButton} onPress={() => handleSignIn('Apple')}>
            <AntDesign name="apple1" size={24} color="#fff" />
            <Text style={styles.signInText}>Continue with Apple</Text>
          </TouchableOpacity>

          <View style={styles.altButtons}>
            <TouchableOpacity style={styles.altButton} onPress={() => handleSignIn('Google')}>
              <AntDesign name="google" size={24} color="black" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.altButton} onPress={() => handleSignIn('X')}>
              <FontAwesome6 name="x-twitter" size={24} color="black" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Terms */}
        <View style={styles.termsContainer}>
          <Text style={styles.termsText}>
            By continuing, you agree to vlore’s{' '}
            <Text style={styles.termsLink} onPress={handleTermsPress}>Terms of Use</Text>
          </Text>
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
  scrollContainer: {
    padding: 20,


  },

  codeContainer: {
    marginVertical: 10
  },
  codeText: {
    color: '#999',
    fontFamily: 'Courier',
    fontSize: 12,
  },
  codeHighlight: {
    color: '#B6FF00',
    fontFamily: 'Courier',
    fontSize: 12,
  },
  signInContainer: {
    marginBottom: 20,
  },
  signInButton: {
    backgroundColor: '#222',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 10,
  },
  signInText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  altButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  altButton: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  termsContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  termsText: {
    color: '#888',
    fontSize: 12,
    textAlign: 'center',
  },
  termsLink: {
    color: '#fff',
    textDecorationLine: 'underline',
  },
});
