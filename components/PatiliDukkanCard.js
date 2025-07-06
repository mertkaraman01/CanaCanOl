import { Image, StyleSheet, Text, View } from 'react-native';

export default function PatiliDukkanCard({ item }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
      <Text style={styles.points}>{item.points.toLocaleString()} PatiPuan</Text>
      <View style={styles.priceWrapper}>
        <Text style={styles.price}>{item.price}</Text>
      </View>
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
    width: 80,
    height: 80,
    marginTop: 16,
  },
  points: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  priceWrapper: {
    backgroundColor: '#F46262',
    width: '100%',
    paddingVertical: 8,
    alignItems: 'center',
  },
  price: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
