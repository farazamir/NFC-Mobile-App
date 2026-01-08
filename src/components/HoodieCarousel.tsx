import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Image
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import TickLogo from '../../assets/images/tick-gray.svg'
import TickActive from '../../assets/images/tick-green.svg'
import HoodieBlack from '../../assets/images/hoodie-black.svg';
import HoodieWhite from '../../assets/images/hoodie-white.svg';
import HoodieGray from '../../assets/images/hoodie-gray.svg';

const IMAGES = [<HoodieBlack />, <HoodieWhite />, <HoodieGray />];

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = SCREEN_WIDTH * 0.48; // 48% to match side-by-side tile
const IMAGE_WIDTH = CARD_WIDTH - 40;

export default function HoodieCarousel({ productData, onImageChange }: { productData: any, onImageChange: (item: any) => void }) {
  const [index, setIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const currentIndex = Math.round(offsetX / CARD_WIDTH);
    setIndex(currentIndex);
    onImageChange(productData[currentIndex]); // Notify parent of current image
  };

  return (
    <View style={styles.card}>
      {/* Top-right icon */}
      <TouchableOpacity style={styles.topRightIcon}>
        <Feather name="arrow-up-right" size={20} color="#000" />
      </TouchableOpacity>

      {/* Status row */}
      <View style={styles.statusRow}>
        <TickLogo />
        <Text style={styles.activeText}>Active</Text>
      </View>

      {/* FlatList carousel */}
      <FlatList
        ref={flatListRef}
        data={productData}
        horizontal
        pagingEnabled
        bounces={false}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH}
        snapToAlignment="center"
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.uuid}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View style={styles.svgContainer}>
            <Image
              source={{ uri: item.image }}
              style={{ width: IMAGE_WIDTH, height: IMAGE_WIDTH, resizeMode: 'contain' }}
            />
          </View>
        )}
      />

      {/* Page indicators */}
      <View style={styles.indicators}>
        {productData.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { backgroundColor: index === i ? '#fff' : '#555' },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#111',
    borderRadius: 12,
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  topRightIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
    backgroundColor: "#fff",
    borderRadius: 25,
    padding: 5
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10
  },
  activeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#A1FF0A',
    marginRight: 6,
  },
  activeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  svgContainer: {
    width: CARD_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});
