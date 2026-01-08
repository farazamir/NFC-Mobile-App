import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { toast } from 'sonner-native';
import Notification from '../../assets/images/notification.svg'
import TapScan from '../../assets/images/tap_to_scan.svg'
import Settings from '../../assets/images/settings.svg'
import HoodieCarousel from '../components/HoodieCarousel';
import { supabase } from '../util/supabase.js'
import NfcManager, { NfcTech, Ndef } from 'react-native-nfc-manager';


// Pre-step, call this before any NFC operations
// NfcManager.start();

interface ProductData {
  year: string;
  edition: string;
  serial: string;
  status: 'Active' | 'Inactive';
  authenticated: boolean;
}
NfcManager.start();


export default function HomeScreen() {
  const [productData, setProductData] = useState<ProductData[] | null>(null);
  const [activeProduct, setActiveProduct] = useState<ProductData | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<any | null>(null);

  const [isTag, setIsTag] = useState<any | null>(null);

  const navigation = useNavigation()
  // Reset product data when screen comes into focus (simulating a fresh scan)
  useFocusEffect(
    useCallback(() => {
      // Reset product data when the screen is focused
      let query = supabase.from("products").select("*", { count: "exact" });

      query.then(({ data, error }) => {
        if (error) {
          console.error('Error fetching products:', error);
          toast.error('Failed to fetch product data');
          return;
        }
        if (data && data.length > 0) {
          // Assuming we want the first product
          setProductData(data);
          setActiveProduct(data[0]);
        } else {
          setProductData(null);
        }
      });

      setProductData(null);
    }, [])
  );


  const handleScanProduct = async () => {
    try {
      console.log('start')
      // register for the NFC tag with NDEF in it
      await NfcManager.requestTechnology(NfcTech.Ndef);
      // the resolved tag object will contain `ndefMessage` property
      setIsAuthenticated('Tag is Authenticated');
      console.log('object');
      const tag = await NfcManager.getTag();
      console.warn('Tag found', tag);
      setIsTag(tag)
    } catch (ex) {
      console.warn('Oops!', ex);
    } finally {
      // stop the nfc scanning
      NfcManager.cancelTechnologyRequest();
    }

  };


  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />


      <View style={styles.header}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={styles.headerTitle}>Morning, Davis</Text>
          <Text style={styles.statusText}>/ CUS2903{'\n'}ACTIVE</Text>
        </View>
        <View style={{ flexGrow: 1, paddingVertical: 30 }}>
          <Text style={styles.headerTitle}>{isTag || isAuthenticated || "Testing Tag"}</Text>
        </View>


        {/* Year / Edition / Serial row */}
        <View style={styles.dataRow}>
          <View>
            <Text style={styles.label}>Year</Text>
            <Text style={styles.value}>{activeProduct?.year ? activeProduct?.year : null}</Text>
          </View>
          <View>
            <Text style={styles.label}>Edition</Text>
            <Text style={styles.value}>{activeProduct?.edition ? activeProduct?.edition : null}</Text>
          </View>
          <View>
            <Text style={styles.label}>N</Text>
            <Text style={styles.value}>{activeProduct?.serial ? activeProduct?.serial : null}</Text>
          </View>
        </View>

        {/* Scanner + preview panel */}
        <View style={styles.scanPanel}>
          {/* Scan Section */}
          <View style={styles.scanLeft}>
            <TapScan />
            <Text style={styles.scanText}>Tap to Scan</Text>
          </View>

          {/* Scan Button */}
          <TouchableOpacity style={styles.scanButton} onPress={handleScanProduct}>
            <Ionicons name="arrow-forward" size={28} color="#000" />
          </TouchableOpacity>
        </View>

        <View style={styles.statusRow}>
          {/* Left Column */}
          <View style={styles.tileColumn}>
            <TouchableOpacity style={[styles.tileBox, { justifyContent: 'space-between' }]} onPress={() => navigation.navigate("Notificaiton" as never)}>
              <View style={styles.iconRow}>
                <Notification />
                <Text style={styles.badge}>6</Text>
              </View>
              <Text style={styles.notificationLabel}>Notifications</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.tileBox} onPress={() => navigation.navigate("Settings" as never)}>
              <Settings />
              <Text style={styles.notificationLabel}>Settings</Text>
            </TouchableOpacity>
          </View>

          {/* Right Column */}
          <View style={styles.carouselColumn}>
            {productData?.length ?
              <HoodieCarousel productData={productData} onImageChange={(item) => setActiveProduct(item)}
              />
              : null}
          </View>
        </View>



      </View>

    </SafeAreaView>
  );
}

// Helper component for displaying product info rows
function ProductInfoRow({ label, value, valueStyle = {} }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, valueStyle]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    padding: 16,
    marginBottom: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  productInfo: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  productImage: {
    width: '100%',
    height: 150,
    resizeMode: 'contain',
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 8,
  },
  productDetails: {
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    color: '#AAAAAA',
    fontSize: 16,
    fontWeight: '500',
  },
  infoValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  authenticatedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkIcon: {
    marginRight: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  emptyText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubText: {
    color: '#AAAAAA',
    textAlign: 'center',
  },
  scanButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#444444',
    padding: 30,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',


  },
  scanIcon: {
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#fff',
    padding: 10,
    borderRadius: 24,
  },
  scanButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  statusText: {
    color: '#aaa',
    fontSize: 12,
    textAlign: 'right',
    fontWeight: '400',
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 20,
  },
  label: {
    color: '#777',
    fontSize: 12,
  },
  value: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
  scanPanel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },
  scanLeft: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 40,
    justifyContent: 'space-between'
  },
  scanText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },

  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 10,
  },

  tileColumn: {
    flex: 1,
    height: 410,
    width: 130,

  },
  carouselColumn: {
    flex: 1,
    height: 400,
    maxWidth: 230
  },

  tileBox: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 12,

  },



  notificationCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    paddingVertical: 20,
  },

  iconRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    // marginBottom: 6,
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 15
  },
  badge: {
    // marginLeft: 6,
    fontSize: 32,
    fontWeight: '600',
    color: '#888',

  },
  notificationLabel: {
    color: '#fff',
    fontSize: 14,
    marginTop: 4,
  },

  previewCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 14,
    width: '48%',
    padding: 12,
    alignItems: 'center',
  },
  previewTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  activeText: {
    color: '#B6FF00',
    fontSize: 12,
    fontWeight: '600',
  },
  previewImage: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },

});