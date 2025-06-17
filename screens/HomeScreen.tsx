import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { toast } from 'sonner-native';
import TickLogo from '../assets/images/tick-gray.svg'
import TickActive from '../assets/images/tick-green.svg'
interface ProductData {
  year: string;
  edition: string;
  serialNumber: string;
  status: 'Active' | 'Inactive';
  authenticated: boolean;
}

export default function HomeScreen() {
  const [productData, setProductData] = useState<ProductData | null>(null);

  // Reset product data when screen comes into focus (simulating a fresh scan)
  useFocusEffect(
    useCallback(() => {
      setProductData(null);
    }, [])
  );

  const handleScanProduct = () => {
    // Simulate NFC reading with a delay
    toast.info('Scanning product...');

    setTimeout(() => {
      // Mock product data - in a real app, this would come from the NFC scan
      const mockProductData: ProductData = {
        year: '2024',
        edition: 'TIM TAAM',
        serialNumber: '150 / 500',
        status: 'Active',
        authenticated: true
      };

      setProductData(mockProductData);
      toast.success('Product authenticated!');
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Home</Text>
      </View>

      <View style={styles.header}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={styles.headerTitle}>Morning, Davis</Text>
          <Text style={styles.statusText}>/ CUS2903{'\n'}ACTIVE</Text>
        </View>

        {/* Year / Edition / Serial row */}
        <View style={styles.dataRow}>
          <View>
            <Text style={styles.label}>Year</Text>
            <Text style={styles.value}>2024</Text>
          </View>
          <View>
            <Text style={styles.label}>Edition</Text>
            <Text style={styles.value}>TIM TIAM</Text>
          </View>
          <View>
            <Text style={styles.label}>N</Text>
            <Text style={styles.value}>150 / 500</Text>
          </View>
        </View>

        {/* Scanner + preview panel */}
        <View style={styles.scanPanel}>
          {/* Scan Section */}
          <View style={styles.scanLeft}>
            <Ionicons name="scan-outline" size={24} color="#fff" />
            <Text style={styles.scanText}>Tap to Scan</Text>
          </View>

          {/* Scan Button */}
          <TouchableOpacity style={styles.scanButton}>
            <Ionicons name="arrow-forward" size={28} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Status & Product */}
        <View style={styles.statusRow}>
          <View style={styles.notificationCard}>
            <View >
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: 'space-between' }}>

                <Feather name="bell" size={28} color="#ccc" />
                <Text style={styles.notificationNumber}>6</Text>
              </View>
              <Text style={styles.notificationText}>Notifications</Text>
            </View>
            <View style={{ flexDirection: "column", alignItems: "center", gap: 10, }}>
              <Feather name="settings" size={28} color="#ccc" />
              <Text style={styles.notificationText}>Settings</Text>
            </View>
          </View>

          <View style={styles.previewCard}>
            <View style={styles.previewTop}>
              <TickActive width={18} height={18} />
              <Text style={styles.activeText}>Active</Text>
              <TouchableOpacity>
                <Ionicons name="arrow-forward-circle" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
            <Image
              source={{ uri: 'https://api.a0.dev/assets/image?text=TIM+TAAM&aspect=1:1&seed=product1' }}
              style={styles.previewImage}
            />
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
    backgroundColor: '#1E1E1E',
    borderWidth: 1,
    borderColor: '#444444',
    padding: 40,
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
    justifyContent:'space-between'
  },
  scanText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },

  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  notificationCard: {
    padding: 16,
    borderRadius: 14,
    width: '48%',

    gap: 20
  },
  notificationNumber: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginVertical: 4,
  },
  notificationText: {
    color: '#ccc',
    fontSize: 12,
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