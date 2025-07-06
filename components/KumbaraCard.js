import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function KumbaraCard({ data }) {
  const router = useRouter();
  const progress = data.collected / data.goal;

  const handlePress = () => {
    router.push({
      pathname: '/patipuanaktar',
      params: {
        data: JSON.stringify(data), // 👈 string olarak gönder
      },
    });
  };

  return (
    <View style={styles.card}>
      <ImageBackground
        source={{ uri: data.image }}
        style={styles.image}
        imageStyle={styles.imageRadius}
      >
        <View style={styles.imageOverlay}>
          <Text style={styles.cardTopTitle}>YATAŞ BEDDING</Text>
          <Text style={styles.cardSubtitle}>İzle – Besle Kumbarası</Text>
        </View>
      </ImageBackground>

      <View style={styles.content}>
        <Text style={styles.title}>{data.title}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Toplanan</Text>
          <Text style={styles.value}>{data.collected.toLocaleString()} PatiPuan</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Gereken</Text>
          <Text style={styles.value}>{data.goal.toLocaleString()} PatiPuan</Text>
        </View>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handlePress}
        >
          <Text style={styles.buttonText}>PatiPuan Aktar 🐶</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 260,
    height: 400,
    borderRadius: 16,
    backgroundColor: '#fff',
    marginRight: 16,
    overflow: 'hidden',
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 200,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  imageRadius: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  imageOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  cardTopTitle: {
    color: '#F46262',
    fontWeight: 'bold',
    fontSize: 13,
  },
  cardSubtitle: {
    color: '#fff',
    fontSize: 12,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 12,
    paddingBottom: 20,
    paddingTop: 10,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 8,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    color: '#555',
  },
  value: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
  },
  progressBar: {
    height: 10,
    backgroundColor: '#eee',
    borderRadius: 5,
    marginTop: 10,
    marginBottom: 16,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#F46262',
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#F46262',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
