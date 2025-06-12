import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { Feather, Ionicons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

// Mock data for the inventory
const mockInventoryData = [
  {
    id: '1',
    edition: 'TIM TAAM',
    serialNumber: '150/500',
    status: 'Active',
    imageUrl: 'https://api.a0.dev/assets/image?text=Product+1&aspect=1:1&seed=product1',
  },
  {
    id: '2',
    edition: 'Essencial',
    serialNumber: '300/500',
    status: 'Active',
    imageUrl: 'https://api.a0.dev/assets/image?text=Product+2&aspect=1:1&seed=product2',
  },
  {
    id: '3',
    edition: 'Classical',
    serialNumber: '271/400',
    status: 'Active',
    imageUrl: 'https://api.a0.dev/assets/image?text=Product+3&aspect=1:1&seed=product3',
  },
  {
    id: '4',
    edition: 'TIM TAAM',
    serialNumber: '180/500',
    status: 'Inactive',
    imageUrl: 'https://api.a0.dev/assets/image?text=Product+4&aspect=1:1&seed=product4',
  },
];

// Calculate dimensions for the grid
const { width } = Dimensions.get('window');
const numColumns = 2;
const gap = 12;
const itemWidth = (width - gap * (numColumns + 1)) / numColumns;

export default function InventoryScreen() {
  const navigation = useNavigation();

  const handleProductPress = (item) => {
    // In a real app, this would navigate to a product details screen
    console.log('Product pressed:', item);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => handleProductPress(item)}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.imageUrl }} style={styles.productImage} />
        {item.status === 'Active' ?
          <View style={styles.statusIndicator} >
            <MaterialCommunityIcons name="checkbox-marked-circle" size={24} color="green" />
            {/* <Ionicons name="checkmark-circle" color='#4CAF50' size={24} /> */}
          </View>
          : null}
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.editionText}>{`Edition: ${item.edition}`}</Text>
        <Text style={styles.serialText}>{`No: ${item.serialNumber}`}</Text>

      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Inventory</Text>
      </View>

      {mockInventoryData.length > 0 ? (
        <FlatList
          data={mockInventoryData}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          contentContainerStyle={styles.gridContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyState}>
          <Feather name="box" size={60} color="#555" />
          <Text style={styles.emptyText}>Your inventory is empty</Text>
          <Text style={styles.emptySubText}>
            Scan your products to add them to your inventory
          </Text>
        </View>
      )}
    </SafeAreaView>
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
  gridContainer: {
    padding: gap,
  },
  productCard: {
    width: itemWidth,
    backgroundColor: 'rgba(255,255,255,0.08)',
    margin: gap / 2,
    borderRadius: 12,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: itemWidth,
    resizeMode: 'cover',
  },
  statusIndicator: {
    position: 'absolute',
    top: 10,
    right: 10,
    // width: 10,
    // height: 10,
    borderRadius: 5,
  },
  productInfo: {
    padding: 12,
  },
  editionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  serialText: {
    color: '#BBBBBB',
    fontSize: 12,
    marginTop: 4,
  },
  statusText: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubText: {
    color: '#AAAAAA',
    textAlign: 'center',
  },
});