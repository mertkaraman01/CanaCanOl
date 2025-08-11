import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import React, { useState } from 'react';

export default function PatiliDukkanCard({ item }) {
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <View style={styles.card}>
      <Image source={typeof item.image === 'string' ? { uri: item.image } : item.image} style={styles.image} resizeMode="contain" />
      <Text style={styles.points}>{item.points.toLocaleString()} CanPuan</Text>
      <View style={styles.priceWrapper}>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Text style={styles.price}>{item.price}</Text>
        </TouchableOpacity>
      </View>
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.4)' }}>
          <View style={{ backgroundColor: '#fff', padding: 24, borderRadius: 12, alignItems: 'center', width: 250 }}>
            <Text style={{ fontSize: 18, marginBottom: 18, textAlign: 'center' }}>Çok Yakında Gelecek</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={{ backgroundColor: '#4CAF50', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 24 }}>
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Tamam</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 140,
    height: 180,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
    elevation: 3,
  },
  image: {
    width: 120,
    height: 120,
    marginTop: 10,
  },
  points: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  priceWrapper: {
    backgroundColor: '#3498DB',
    width: '100%',
    paddingVertical: 6,
    alignItems: 'center',
  },
  price: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
