import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { toast } from 'sonner-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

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

      <View style={styles.content}>
        {productData ? (
          <View style={styles.productInfo}>
            <View style={styles.productDetails}>
              <ProductInfoRow label="Year:" value={productData.year} />
              <ProductInfoRow label="Edition:" value={productData.edition} />
              <ProductInfoRow label="N°:" value={productData.serialNumber} />
              <ProductInfoRow
                label="Status:"
                value={productData.status}
                valueStyle={{
                  color: productData.status === 'Active' ? '#4CAF50' : '#F44336',
                  fontWeight: '600'
                }}
              />
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Authentic:</Text>
                <View style={styles.authenticatedContainer}>
                  {productData.authenticated && (
                    <Feather name="check" size={16} color="#4CAF50" style={styles.checkIcon} />
                  )}
                  <Text style={[
                    styles.infoValue,
                    { color: productData.authenticated ? '#4CAF50' : '#F44336' }
                  ]}>
                    {productData.authenticated ? 'Authenticated' : 'Not Authenticated'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Product image placeholder */}
            <Image
              source={{ uri: 'https://api.a0.dev/assets/image?text=Product&aspect=1:1&seed=product123' }}
              style={styles.productImage}
            />
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No product scanned</Text>
            <Text style={styles.emptySubText}>Tap the button below to scan your product</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.scanButton}
          onPress={handleScanProduct}
        >
          <MaterialCommunityIcons name="barcode-scan" size={24} color="#fff" style={styles.scanIcon} />

          <Text style={styles.scanButtonText}>SCAN YOUR PRODUCT</Text>
        </TouchableOpacity>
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
    padding: 10,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,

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
});