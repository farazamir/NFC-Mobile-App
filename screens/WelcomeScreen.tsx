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
import LogoIcon from '../assets/images/logo.svg';
import HoodieGray from '../assets/images/hoodie-gray.svg';
import HoodieBlack from '../assets/images/hoodie-black.svg'
import HoodieWhite from '../assets/images/hoodie-white.svg'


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
        <View style={{ position: 'absolute', right: 0, top: 20, zIndex: 10 }}>
          <HoodieGray width={40} height={150} />
        </View>
        {/* Product Grid */}
        <View style={styles.grid}>
          {/* Top Icon Row */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <View style={styles.productBox}>
              <LogoIcon width={80} height={80} />
            </View>

            <TouchableOpacity style={styles.productBox}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 4, justifyContent: "center", paddingVertical: 30 }}>
                <Text style={styles.visitStoreText}>VISIT STORE</Text>
                <Entypo name="arrow-long-right" size={18} color="lime" />
              </View>
            </TouchableOpacity>

          </View>



          {/* Product Row 1 */}
          <View style={styles.productRow}>
            <View style={styles.productBox}>
              <HoodieBlack width={80} height={80} />
            </View>
            <View style={styles.productBox}>

              <Text style={styles.productText}>/NTAG424{'\n'}Black Hoodie{'\n'}M{'\n'}Active</Text>
            </View>
            <View style={styles.productBox}>
              <Text style={styles.productText}>/NTAG315{'\n'}White Hoodie{'\n'}S{'\n'}Active</Text>

            </View>
            <View style={styles.productBox}>
              <HoodieWhite width={80} height={80} />
            </View>
          </View>
        </View>


        {/* Code snippet */}
        <View style={styles.codeContainer}>
          <Text style={styles.codeText}>{'>_'}code: 0xVLR</Text>
          <Text style={styles.codeText}>{'>_'}status: synced</Text>
          <Text style={styles.codeHighlight}>{'>_'}welcome to the phygital era</Text>
        </View>

        {/* Sign-in buttons */}
        <View style={styles.signInContainer}>
          <TouchableOpacity style={styles.signInButton} onPress={() => handleSignIn('Apple')}>
            <AntDesign name="apple1" size={18} color="#fff" />
            <Text style={styles.signInText}>Continue with Apple</Text>
          </TouchableOpacity>

          <View style={styles.altButtons}>
            <TouchableOpacity style={styles.altButton} onPress={() => handleSignIn('Google')}>
              <AntDesign name="google" size={20} color="black" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.altButton} onPress={() => handleSignIn('X')}>
              <AntDesign name="twitter" size={20} color="black" />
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
    paddingBottom: 40,

  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,

  },
  gridIcon: {
    width: 260,
    height: 260,
    marginBottom: 20,



  },
  visitStore: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 20,

  },
  visitStoreText: {
    color: 'lime',
    marginRight: 8,
    fontWeight: 'bold',
    fontSize: 12,
  },
  gridImage: {
    width: 60,
    height: 60,

  },
  product: {
    width: '48%',
    marginVertical: 10,
    alignItems: 'center',
    backgroundColor: "black"

  },
  productImage: {
    width: 200,
    height: 200,
    resizeMode: 'cover',
    marginBottom: 8,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    flexWrap: 'wrap',

    gap: 10
  },

  productBox: {
    backgroundColor: '#0A0A0A',
    borderColor: '#222',
    borderWidth: 1,
    borderRadius: 12,
    width: '48%',
    height: 150, // Ensures equal height
    paddingVertical: 30,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: "column"

  },

  productText: {
    color: '#aaa',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  codeContainer: {
    marginBottom: 24,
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
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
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
    paddingVertical: 14,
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
