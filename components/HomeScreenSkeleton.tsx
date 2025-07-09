
import React from 'react';
import { StyleSheet, View } from 'react-native';
import KumbaraCardSkeleton from './KumbaraCardSkeleton';

export default function HomeScreenSkeleton() {
  return (
    <View style={styles.container}>
      {/* Story skeleton */}
      <View style={styles.storyRow}>
        {Array.from({ length: 3 }).map((_, idx) => (
          <View key={idx} style={styles.storyCircle} />
        ))}
      </View>
      {/* Kumbaralar section title skeleton */}
      <View style={styles.sectionTitle} />
      {/* Kumbaralar skeleton */}
      <View style={styles.kumbaralarRow}>
        {Array.from({ length: 3 }).map((_, idx) => (
          <KumbaraCardSkeleton key={idx} />
        ))}
      </View>
      {/* Patili Dükkan skeleton */}
      <View style={styles.sectionTitle} />
      <View style={styles.shopRow}>
        {Array.from({ length: 2 }).map((_, idx) => (
          <View key={idx} style={styles.shopCard} />
        ))}
      </View>
      {/* News skeleton */}
      <View style={styles.sectionTitle} />
      <View style={styles.newsList}>
        {Array.from({ length: 2 }).map((_, idx) => (
          <View key={idx} style={styles.newsCard} />
        ))}
      </View>
    </View>
  );
}

const skeletonColor = '#e0e0e0';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 30,
  },
  // header removed
  storyRow: {
    flexDirection: 'row',
    marginLeft: 16,
    marginBottom: 20,
  },
  storyCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: skeletonColor,
    marginRight: 16,
  },
  sectionTitle: {
    height: 22,
    width: '40%',
    backgroundColor: skeletonColor,
    borderRadius: 8,
    marginLeft: 16,
    marginTop: 20,
    marginBottom: 10,
  },
  kumbaralarRow: {
    flexDirection: 'row',
    marginLeft: 16,
    marginBottom: 20,
  },
  shopRow: {
    flexDirection: 'row',
    marginLeft: 16,
    marginBottom: 20,
  },
  shopCard: {
    width: 140,
    height: 180,
    backgroundColor: skeletonColor,
    borderRadius: 16,
    marginRight: 12,
  },
  newsList: {
    marginLeft: 16,
    marginRight: 16,
    marginBottom: 20,
  },
  newsCard: {
    height: 180,
    backgroundColor: skeletonColor,
    borderRadius: 12,
    marginBottom: 16,
    width: '100%',
  },
});
