import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Pressable, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AntDesign, Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function WelcomeScreen() {
  const navigation = useNavigation();

  const handleSignIn = (provider: string) => {
    // In a real implementation, this would handle actual authentication
    // For now, we'll just navigate to the main app
    console.log(`Sign in with ${provider}`);
    navigation.navigate('MainApp' as never);
  };

  const handleTermsPress = () => {
    Linking.openURL('https://vlore.com/terms');
  };

  const handlePrivacyPress = () => {
    Linking.openURL('https://vlore.com/privacy');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.content}>
        {/* Logo area */}
        <View style={styles.logoContainer}>
          <Image
            source={require("../assets/images/v-lapel.png")}
            style={styles.logo}
          />
          <Text style={styles.tagline}>Enter the vlore system</Text>
        </View>

        {/* Sign-in buttons */}
        <View style={styles.signInContainer}>
          <TouchableOpacity
            style={styles.signInButton}
            onPress={() => handleSignIn('Apple')}
          >
            <AntDesign name="apple1" size={20} color="#FFFFFF" />
            <Text style={styles.signInText}>SIGN IN WITH APPLE</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.signInButton}
            onPress={() => handleSignIn('Google')}
          >
            <AntDesign name="google" size={20} color="#FFFFFF" />
            <Text style={styles.signInText}>SIGN IN WITH GOOGLE</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.signInButton}
            onPress={() => handleSignIn('X')}
          >
            <AntDesign name="twitter" size={20} color="#FFFFFF" />
            <Text style={styles.signInText}>SIGN IN WITH X</Text>
          </TouchableOpacity>
        </View>

        {/* Terms and Privacy */}
        <View style={styles.termsContainer}>
          <View style={styles.terms}>

            <Text style={styles.termsText}>By continuing, you agree to our </Text>
            <Pressable onPress={handleTermsPress}>
              <Text style={styles.termsLink}>Terms</Text>
            </Pressable>
            <Text style={styles.termsText}> and </Text>
            <Pressable onPress={handlePrivacyPress}>
              <Text style={styles.termsLink}>Privacy Policy</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 60,
    backgroundColor: "black"
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
  tagline: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 16,
    letterSpacing: 1,
  },
  signInContainer: {
    width: '100%',
    gap: 12,
    marginBottom: 40,
  },
  signInButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 16,
    borderRadius: 25,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  signInText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  termsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: 20,
  },
  terms: {
    width: "60%",
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  termsText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
  },
  termsLink: {
    color: '#FFFFFF',
    fontSize: 12,
    textDecorationLine: 'underline',
  },
});