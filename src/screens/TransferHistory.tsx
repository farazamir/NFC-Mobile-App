import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Image,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import { toast } from 'sonner-native';
import TickLogo from '../../assets/images/tick-gray.svg'
import TickActive from '../../assets/images/tick-green.svg'
// Mock data for the transfer list
const mockProductsData = [
  {
    id: '1',
    edition: 'TIM TAAM',
    serialNumber: '150/500',
    status: 'Active',
    imageUrl: 'https://api.a0.dev/assets/image?text=TIM+TAAM&aspect=1:1&seed=product1',
  },
  {
    id: '2',
    edition: 'Essencial',
    serialNumber: '300/500',
    status: 'Active',
    imageUrl: 'https://api.a0.dev/assets/image?text=Essencial&aspect=1:1&seed=product2',
  },
  {
    id: '3',
    edition: 'Classical',
    serialNumber: '271/400',
    status: 'Active',
    imageUrl: 'https://api.a0.dev/assets/image?text=Classical&aspect=1:1&seed=product3',
  },
];

export default function TransferScreen() {


  const renderItem = ({ item }) => (
    <View style={styles.productCard}>
      <View style={styles.indicators} >
        {item.status === 'Active' ? <TickActive /> : <TickLogo />}
        <View style={styles.activeIndicator} >
          <Text>
            {item.status}
          </Text>
        </View>
      </View>
      <View style={styles.cardContent}>

        <Image source={{ uri: item.imageUrl }} style={styles.productImage} />
        <View style={styles.productInfo}>
          <View style={styles.productInner}>

            <View>
              <Text>Year</Text>
              <Text style={styles.productText}>202{item.id}</Text>
            </View>
            <View>
              <Text>N</Text>
              <Text style={styles.productText}>{item.serialNumber}</Text>
            </View>
          </View>
          <View>
            <Text>Edition</Text>
            <Text style={styles.productText}>{item.edition}</Text>
          </View>
        </View>
      </View>
      <View
        style={styles.transferButton}

      >
        <Text style={styles.transferButtonText}>TRANSFER To</Text>
        <Text style={styles.transferButtonText}>Example@gmail.com</Text>
      </View>
      <View
        style={styles.purchaseInner}
      >
        <View>
          <Text style={styles.transferButtonText}>Purchase Date</Text>
          <Text style={styles.transferButtonText}>20 /08 /2024</Text>
        </View>
        <View>
          <Text style={styles.transferButtonText}>Transfer Date</Text>
          <Text style={styles.transferButtonText}>30 /08 /2024</Text>
        </View>
      </View>
    </View>
  );



  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Transfer</Text>
      </View>

      <FlatList
        data={mockProductsData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Feather name="inbox" size={60} color="#555" />
            <Text style={styles.emptyText}>No products to transfer</Text>
            <Text style={styles.emptySubText}>
              Products will appear here when they are available for transfer
            </Text>
          </View>
        }
      />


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
  listContainer: {
    padding: 16,
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center"

  },
  activeIndicator: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    padding: 10,
    borderRadius: 5,
    fontSize: 12

  },
  productCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    marginBottom: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: '#555',
    gap: 5
  },
  productImage: {
    width: 100,
    height: 90,
    borderRadius: 8,
    marginRight: 16,
  },
  cardContent: {
    flexDirection: "row"
  },
  productInfo: {
    flex: 1,
  },
  productText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 4,
  },
  transferButton: {
    backgroundColor: '#232323',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 5,

  },
  transferButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    height: 400,
  },
  productInner: {
    justifyContent: 'space-between',
    flexDirection: "row",

  },
  purchaseInner: {
    justifyContent: 'space-between',
    flexDirection: "row",
    backgroundColor: '#1C1C1C',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 5,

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
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  modalView: {
    backgroundColor: '#111111',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  selectedProductHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingBottom: 16,
  },
  selectedProductImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  selectedProductInfo: {
    marginLeft: 16,
  },
  selectedProductText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 4,
  },
  modalContent: {
    alignItems: 'center',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  modalSubtitle: {
    color: '#AAAAAA',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  pinInput: {
    backgroundColor: '#222222',
    borderRadius: 8,
    padding: 12,
    width: '100%',
    color: '#FFFFFF',
    fontSize: 16,
    letterSpacing: 4,
    textAlign: 'center',
    marginBottom: 24,
  },
  modalButton: {
    backgroundColor: '#333333',
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 8,
  },
  modalButtonDisabled: {
    opacity: 0.5,
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  closeButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#999999',
    fontSize: 14,
    fontWeight: '500',
  },
  loader: {
    marginVertical: 24,
  },
  successIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(76,175,80,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  newPinContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#222',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    width: '100%',
  },
  newPinLabel: {
    color: '#AAAAAA',
    fontSize: 16,
    marginRight: 8,
  },
  newPinValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 2,
  },
  pinNote: {
    color: '#AAAAAA',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 24,
  },
});