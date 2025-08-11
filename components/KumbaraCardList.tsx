
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
export default function KumbaraCardList({ data, isFavorite, toggleFavorite, favoriteLoading }: {
  data: any,
  isFavorite: boolean,
  toggleFavorite: (id: string) => void,
  favoriteLoading?: boolean
}) {
  const router = useRouter();
  const progress = data.collected / data.goal;

  const handlePress = () => {
    router.push({
      pathname: '/patipuanaktar',
      params: { 
        data: JSON.stringify(data) 
      },
    });
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.logoCol}>
          <Image source={{ uri: data.image }} style={styles.logoImg} resizeMode="contain" />
        </View>
        <View style={styles.headerTextCol}>
          <Text style={styles.title} numberOfLines={3} ellipsizeMode="tail">{data.title}</Text>
        </View>
        <TouchableOpacity style={styles.favoriteBtn} onPress={() => toggleFavorite(data.id)} disabled={favoriteLoading}>
          <Text style={[styles.favoriteStar, isFavorite && { color: '#3498DB' }]}>{isFavorite ? '★' : '☆'}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.infoRowVertical}>
        <Text style={styles.infoTextBig}>
          Toplanan {data.collected?.toLocaleString()} CanPuan
        </Text>
        <Text style={styles.infoTextBig}>
          Gereken {data.goal?.toLocaleString()} CanPuan
        </Text>
      </View>
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${Math.min(progress * 100, 100)}%` }]} />
      </View>
      <TouchableOpacity style={styles.transferBtn} onPress={handlePress}>
        <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
            <Text style={styles.transferBtnText}>CanPuan Aktar </Text>
            <Image source={require('../assets/images/main-logo.png')} style={{width: 30, height: 30, resizeMode: 'contain', marginTop: 3}} />
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    marginBottom: 18,
    padding: 0,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    overflow: 'hidden',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingTop: 18,
    marginBottom: 4,
  },
  logoCol: {
    width: 90,
    height: 90,
    borderRadius: 18,
    backgroundColor: '#fafafa',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 18,
  },
  logoImg: {
    width: 78,
    height: 78,
    borderRadius: 14,
  },
  infoRowVertical: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginBottom: 8,
    marginLeft: 18,
    marginRight: 18,
    gap: 2,
  },
  infoTextBig: {
    fontSize: 16,
    color: '#444',
    fontWeight: '500',
    marginBottom: 2,
  },
  headerTextCol: {
    flex: 1,
    justifyContent: 'center',
    minHeight: 78,
    paddingRight: 8,
  },
  headerTopTitle: {
    color: '#3498DB',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 2,
  },
  headerSubtitle: {
    color: '#888',
    fontSize: 12,
  },
  favoriteBtn: {
    marginLeft: 8,
    padding: 4,
  },
  favoriteStar: {
    fontSize: 40,
    color: '#3498DB',
  },
  title: {
    fontWeight: 'light',
    fontSize: 20,
    color: '#222',
    marginBottom: 8,
    flexShrink: 1,
    flexWrap: 'wrap',
    lineHeight: 26,
    textAlign: 'left',
    width: '100%',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    marginLeft: 18,
    marginRight: 18,
  },
  infoText: {
    fontSize: 15,
    color: '#444',
  },
  progressBarBg: {
    height: 16,
    backgroundColor: '#eee',
    borderRadius: 8,
    marginBottom: 14,
    marginTop: 2,
    marginLeft: 18,
    marginRight: 18,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#3498DB',
    borderRadius: 8,
  },
  transferBtn: {
    backgroundColor: '#3498DB',
    borderRadius: 0,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 2,
  },
  transferBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
