import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Header from '../../components/Header';
import PatiliDukkanCard from '../../components/PatiliDukkanCard';

const shopItems = [
  {
    id: '1',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 80000,
    price: '79,99 ₺',
  },
  {
    id: '2',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 100000,
    price: '89,99 ₺',
  },
  {
    id: '3',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 300000,
    price: '279,99 ₺',
  },
  {
    id: '4',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 1000000,
    price: '599,99 ₺',
  },
  {
    id: '5',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 1500000,
    price: '799,99 ₺',
  },
  {
    id: '6',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 25000000,
    price: '6.999,99 ₺',
  },
  {
    id: '7',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 50000000,
    price: '9.999,99 ₺',
  },
];

export default function DukkanScreen() {
  return (
    <View style={styles.container}>
      <Header />
      <Text style={styles.title}>Patili Dükkan</Text>
      <Text style={styles.subtitle}>Canlara daha fazla destek olmak mı istiyorsun?</Text>
      <ScrollView contentContainerStyle={styles.grid}>
        {shopItems.map((item) => (
          <PatiliDukkanCard key={item.id} item={item} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F46262',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingLeft: 40,
    paddingRight: 8,
    paddingBottom: 32,
    gap: 12,
  },
});
