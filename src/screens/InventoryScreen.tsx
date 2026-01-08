import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Dimensions, ScrollView, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Feather, Ionicons } from '@expo/vector-icons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import TickLogo from '../../assets/images/tick-gray.svg'
import TickActive from '../../assets/images/tick-green.svg'
import Features from '../../assets/images/features.svg'
import Info from '../../assets/images/info.svg'
import BottomCenterModal from '../components/DialogBox';
import { supabase } from '../util/supabase';
import { toast } from 'sonner-native';
// Mock data for the inventory
const mockInventoryData = [
  {
    id: '1',
    edition: 'TIM TAAM',
    serial: '150/500',
    status: 'Active',
    imageUrl: 'https://api.a0.dev/assets/image?text=Product+1&aspect=1:1&seed=product1',
  },
  {
    id: '2',
    edition: 'Essencial',
    serial: '300/500',
    status: 'Active',
    imageUrl: 'https://api.a0.dev/assets/image?text=Product+2&aspect=1:1&seed=product2',
  },
  {
    id: '3',
    edition: 'Classical',
    serial: '271/400',
    status: 'Active',
    imageUrl: 'https://api.a0.dev/assets/image?text=Product+3&aspect=1:1&seed=product3',
  },
  {
    id: '4',
    edition: 'TIM TAAM',
    serial: '180/500',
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
  const [productData, setProductData] = useState(null);
  const navigation = useNavigation();
  const [visible, setVisible] = useState(false)
  const [visibleDetail, setVisibleDetail] = useState(false)

  const handleProductPress = (item) => {
    // In a real app, this would navigate to a product details screen
    console.log('Product pressed:', item);
    setVisible(true)
  };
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

        } else {
          setProductData(null);
        }
      });

      setProductData(null);
    }, [])
  );


  const renderItem = ({ item }) => (
    <View
      style={styles.productCard}

    >
      <View style={styles.indicators} >
        {item.status ? <TickActive /> : <TickLogo />}
        <View style={styles.activeIndicator} >
          <Text style={styles.indicatorText}>
            {item.status ? "Active" : "InActive"}
          </Text>
        </View>
      </View>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.productImage} />
      </View>
      <View style={styles.productInfo}>
        <View>
          <Text>Year</Text>
          <Text style={styles.editionText}>{`202${item.id}`}</Text>
        </View>
        <View>
          <Text>N</Text>
          <Text style={styles.serialText}>{`${item.serial}`}</Text>
        </View>

      </View>
      <View style={styles.productInfo}>
        <View>
          <Text>Edition</Text>
          <Text style={styles.editionText}>{`${item.edition}`}</Text>
        </View>
        <TouchableOpacity onPress={() => handleProductPress(item)}>

          <Feather name="more-horizontal" size={30} />
          <BottomCenterModal visible={visible} onClose={() => setVisible(false)} text={"options"}>
            <View style={styles.optioncontainer}>
              {/* Info Option */}
              <TouchableOpacity style={styles.optionRow} onPress={() => { setVisibleDetail(true); setVisible(false) }}>
                <Info />
                <Text style={styles.optionText}>Info</Text>
              </TouchableOpacity>

              {/* Feature in home page */}
              <View style={styles.optionRow}>
                <Features />
                <Text style={[styles.optionText, { color: '#888' }]}>
                  Feature in home page
                </Text>
              </View>
            </View>
          </BottomCenterModal>
          <BottomCenterModal visible={visibleDetail} onClose={() => setVisibleDetail(false)} text={"info"}>
            <ScrollView >
              {/* Top Badge Section */}
              <View style={styles.topSection}>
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

              {/* About Product Section */}
              <Text style={styles.sectionTitle}>About Product</Text>

              <Text style={styles.description}>
                Introducing “Portal 01” — the first hoodie from VLORE’s new era, where digital and physical realities converge.
              </Text>
              <Text style={styles.description}>
                Crafted from ultra-soft organic cotton blended with recycled polyester, its fabric feels both premium and eco-friendly. A pixelated vortex design, inspired by glitch art, sits at the heart, surrounded by bold, asymmetric digital flames.
              </Text>

              <Text style={styles.description}>
                Each hoodie features a discreet NFC tag embedded in the hem, linking to a digital collectible on the blockchain.
              </Text>

              <Text style={styles.description}>
                Only 100 units exist, each numbered and authenticated, unlocking access to exclusive AR experiences and secret community events. “Portal 01” isn’t just apparel—it’s a wearable key to the VLORE universe, blending high fashion, technology, and storytelling.
              </Text>
            </ScrollView>

          </BottomCenterModal>
        </TouchableOpacity>
      </View>

    </View >
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Inventory</Text>
      </View>

      {productData?.length > 0 ? (
        <FlatList
          data={productData}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          contentContainerStyle={styles.gridContainer}
          showsVerticalScrollIndicator={false}
          disableVirtualization={false}

        />
      ) : (
        <View style={styles.emptyState}>
          <Feather name="box" size={60} color="#555" />
          <Text style={styles.emptyText}>Your inventory is empty</Text>
          <Text style={styles.emptySubText}>
            Tap to Scan
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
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
    // padding: gap,
    // flex: 1
  },
  productCard: {
    width: "50%",

    // margin: gap / 2,
    borderColor: "#343434",
    overflow: 'hidden',
    borderWidth: 1,
    padding: 5
  },
  imageContainer: {
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: itemWidth,
    resizeMode: 'cover',
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center",
    marginBottom: 4

  },
  optioncontainer: {

  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
  optionText: {
    fontSize: 18,
    color: '#ccc',
  },

  activeIndicator: {
    backgroundColor: '#1C1C1C',
    padding: 10,
    borderRadius: 5,
    fontSize: 12,


  },
  indicatorText: {

    color: "#6C6F75"
  },
  productInfo: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between'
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

  topSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#141414',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  label: {
    color: '#aaa',
    fontSize: 12,
  },
  value: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  sectionTitle: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },
  description: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 14,
    lineHeight: 20,
  },
  link: {
    color: '#87CEFA',
    fontSize: 14,
    marginBottom: 14,
    lineHeight: 20,
  },

});