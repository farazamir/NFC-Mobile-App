// components/LanguageSelector.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const languages = ['French', 'Dutch', 'English', 'Spanish'];

export default function LanguageSelector() {

    const [selected, setSelected] = useState('English');

    const renderItem = ({ item }: { item: string }) => (
        <TouchableOpacity
            style={{
                paddingVertical: 14,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}
            onPress={() => setSelected(item)}
        >
            <Text style={{ color: '#fff', fontSize: 16 }}>{item}</Text>
            <Ionicons
                name="checkmark-circle"
                size={20}
                color={item === selected ? '#fff' : '#555'}
            />
        </TouchableOpacity>
    );

    return (
        <>


            <View
                style={{
                    flex: 1,

                }}
            >
                <FlatList
                    data={languages}
                    keyExtractor={(item) => item}
                    renderItem={renderItem}
                />

            </View>

        </>
    );
}
