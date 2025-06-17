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
import TickLogo from '../assets/images/tick-gray.svg'
import TickActive from '../assets/images/tick-green.svg'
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
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [step, setStep] = useState(1); // 1: PIN entry, 2: Scanning, 3: Completed
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [newPin, setNewPin] = useState('');

  const handleTransfer = (product) => {
    setSelectedProduct(product);
    setModalVisible(true);
    setStep(1);
    setPin('');
  };

  const handlePinSubmit = () => {
    if (pin.length !== 4) {
      toast.error('Please enter a valid 4-digit PIN');
      return;
    }

    // Simulate verifying PIN
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setStep(2);

      // Simulate NFC scanning
      setTimeout(() => {
        setStep(3);
        // Generate a new PIN for the next owner
        setNewPin(Math.floor(1000 + Math.random() * 9000).toString());
      }, 2000);
    }, 1500);
  };

  const handleCompleteTransfer = () => {
    setModalVisible(false);
    toast.success('Product transferred successfully!');
  };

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
      <TouchableOpacity
        style={styles.transferButton}
        onPress={() => handleTransfer(item)}
      >
        <Text style={styles.transferButtonText}>TRANSFER To</Text>
        <Text style={styles.transferButtonText}>Example@gmail.com</Text>
      </TouchableOpacity>
      <View
        style={styles.productInner}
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

  // Modal content based on the current step
  const renderModalContent = () => {
    switch (step) {
      case 1: // PIN Entry
        return (
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Enter Owner PIN</Text>
            <Text style={styles.modalSubtitle}>
              Enter your 4-digit PIN to authenticate the transfer
            </Text>
            <TextInput
              style={styles.pinInput}
              placeholder="Enter PIN"
              placeholderTextColor="#666"
              keyboardType="number-pad"
              maxLength={4}
              secureTextEntry
              value={pin}
              onChangeText={setPin}
            />
            <TouchableOpacity
              style={[styles.modalButton, pin.length !== 4 && styles.modalButtonDisabled]}
              onPress={handlePinSubmit}
              disabled={pin.length !== 4 || loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.modalButtonText}>VERIFY</Text>
              )}
            </TouchableOpacity>
          </View>
        );

      case 2: // Scanning
        return (
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Scanning Product</Text>
            <ActivityIndicator size="large" color="#FFF" style={styles.loader} />
            <Text style={styles.modalSubtitle}>
              Please hold your phone near the NFC tag
            </Text>
          </View>
        );

      case 3: // Completed
        return (
          <View style={styles.modalContent}>
            <View style={styles.successIconContainer}>
              <Feather name="check" size={40} color="#4CAF50" />
            </View>
            <Text style={styles.modalTitle}>Transfer Complete</Text>
            <Text style={styles.modalSubtitle}>
              Product has been transferred successfully
            </Text>
            <View style={styles.newPinContainer}>
              <Text style={styles.newPinLabel}>New Owner PIN:</Text>
              <Text style={styles.newPinValue}>{newPin}</Text>
            </View>
            <Text style={styles.pinNote}>
              Please share this PIN with the new owner. The new owner must contact VLORE via email to receive their personalized GLB file.
            </Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={handleCompleteTransfer}
            >
              <Text style={styles.modalButtonText}>DONE</Text>
            </TouchableOpacity>
          </View>
        );

      default:
        return null;
    }
  };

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

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            {selectedProduct && (
              <View style={styles.selectedProductHeader}>
                <Image
                  source={{ uri: selectedProduct.imageUrl }}
                  style={styles.selectedProductImage}
                />
                <View style={styles.selectedProductInfo}>
                  <Text style={styles.selectedProductText}>{selectedProduct.edition}</Text>
                  <Text style={styles.selectedProductText}>{selectedProduct.serialNumber}</Text>
                </View>
              </View>
            )}

            {renderModalContent()}

            {step === 1 && (
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>CANCEL</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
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
    padding: 16,
    borderWidth: 1,
    borderColor: '#555'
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
    backgroundColor: '#1E1E1E',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#444',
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
    flexDirection: "row"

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