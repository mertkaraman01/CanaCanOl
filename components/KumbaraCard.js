import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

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
          <Text style={styles.cardTopTitle}>{data.title}</Text>
        </View>
      </ImageBackground>

      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.label}>Toplanan</Text>
          <Text style={styles.value}>{data.collected.toLocaleString()} CanPuan</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Gereken</Text>
          <Text style={styles.value}>{data.goal.toLocaleString()} CanPuan</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={handlePress}
        >
          <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
            <Text style={styles.buttonText}>CanPuan Aktar </Text>
            <Image source={require('../assets/images/main-logo.png')} style={{width: 30, height: 30, resizeMode: 'contain', marginTop: 5}} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 260,
    height: 350,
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
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  cardSubtitle: {
    color: '#fff',
    fontSize: 12,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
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
    backgroundColor: '#3498DB',
    borderRadius: 5,
  },
  button: {
    backgroundColor: '#3498DB',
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
