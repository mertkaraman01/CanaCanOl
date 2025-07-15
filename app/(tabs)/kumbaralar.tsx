import { useFocusEffect } from 'expo-router';
import { collection, getDocs } from 'firebase/firestore';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { db } from '../../FirebaseConfig';
import Header from '../../components/Header';
import KumbaraCardList from '../../components/KumbaraCardList';
import KumbaraCardListSkeleton from '../../components/KumbaraCardListSkeleton';
import { useFavorites } from '../../hooks/useFavorites';

const CATEGORY_TABS = [
  { key: 'favorites', label: 'Favoriler' },
  { key: 'kurumsal', label: 'Kurumsal' },
  { key: 'okullar', label: 'Okullar' },
  { key: 'sehirler', label: 'Şehirler' },
];

type Kumbara = {
  id: string;
  image: string;
  title: string;
  collected: number;
  goal: number;
  highlighted?: boolean;
  category?: string;
};

export default function KumbaralarScreen() {
  const [kumbaras, setKumbaras] = useState<Kumbara[]>([]);
  const [kumbarasFavorites, setKumbarasFavorites] = useState<Kumbara[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('kurumsal');
  const [loading, setLoading] = useState(true);
  const { favoriteIds, toggleFavorite, loading: favoriteLoading } = useFavorites();
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const fetchKumbaras = useCallback(async () => {
    setLoading(true);
    try {
      const kumbaraCol = collection(db, 'kumbaras');
      const kumbaraSnapshot = await getDocs(kumbaraCol);
      const kumbaraArr = kumbaraSnapshot.docs.map(docSnap => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          image: data.image,
          title: data.title,
          collected: data.collected,
          goal: data.goal,
          highlighted: data.highlighted,
          category: data.category,
        };
      });
      setKumbaras(kumbaraArr);
    } catch (e) {
      console.error('Kumbara fetch error:', e);
      setKumbaras([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(       // Fetch from firestore on tab focus
    useCallback(() => {
      fetchKumbaras();
    }, [fetchKumbaras])
  );
  useEffect(() => {       // Fetch from firestore on category change
    fetchKumbaras();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  useEffect(() => {        // Update favorites list when favoriteIds or kumbaras change
    if (!favoriteIds) return;
    const favs = kumbaras.filter(k => favoriteIds.includes(k.id));
    setKumbarasFavorites(favs);
  }, [favoriteIds, kumbaras]);

  const filteredKumbaras = selectedCategory === 'favorites'
    ? kumbarasFavorites
    : kumbaras.filter(k => (k.category || '').toLowerCase() === selectedCategory);

  // Animate fade when category changes
  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  },);

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.tabsRow}>
        {CATEGORY_TABS.map(tab => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, selectedCategory === tab.key && styles.tabActive]}
            onPress={() => setSelectedCategory(tab.key)}
          >
            <Text style={[styles.tabText, selectedCategory === tab.key && styles.tabTextActive]}>
              {tab.label}
            </Text>
            {tab.key === 'favorites' && <Text style={styles.star}>★</Text>}
          </TouchableOpacity>
        ))}
      </View>
      <Animated.ScrollView contentContainerStyle={styles.kumbarasList} style={{ opacity: fadeAnim }}>
        {loading ? (
          <>
            <KumbaraCardListSkeleton />
            <KumbaraCardListSkeleton />
            <KumbaraCardListSkeleton />
          </>
        ) : filteredKumbaras.length === 0 ? (
          <Text style={{ marginTop: 40, textAlign: 'center', color: '#888' }}>Hiç kumbara bulunamadı.</Text>
        ) : (
          filteredKumbaras.map(item => (
            <KumbaraCardList
              key={item.id}
              data={item}
              isFavorite={favoriteIds.includes(item.id)}
              toggleFavorite={toggleFavorite}
              favoriteLoading={favoriteLoading}
            />
          ))
        )}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: '#fff',
  },
  tab: {
    marginRight: 18,
    paddingBottom: 6,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabActive: {
    borderBottomColor: '#F46262',
  },
  tabText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '400',
  },
  tabTextActive: {
    color: '#F46262',
    fontWeight: 'bold',
  },
  star: {
    color: '#F46262',
    fontSize: 18,
    marginLeft: 4,
    marginTop: 1,
  },
  kumbarasList: {
    padding: 16,
    paddingTop: 8,
    gap: 18,
  },
});
