import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function KumbaraCardSkeleton() {
  return (
    <View style={styles.card}>
      <View style={styles.image} />
      <View style={styles.content}>
        <View style={styles.title} />
        <View style={styles.row}>
          <View style={styles.label} />
          <View style={styles.value} />
        </View>
        <View style={styles.row}>
          <View style={styles.label} />
          <View style={styles.value} />
        </View>
        <View style={styles.progressBar} />
        <View style={styles.button} />
      </View>
    </View>
  );
}

const skeletonColor = '#e0e0e0';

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
    backgroundColor: skeletonColor,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 12,
    paddingBottom: 20,
    paddingTop: 10,
  },
  title: {
    width: '70%',
    height: 18,
    backgroundColor: skeletonColor,
    borderRadius: 6,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    width: 60,
    height: 12,
    backgroundColor: skeletonColor,
    borderRadius: 6,
  },
  value: {
    width: 80,
    height: 12,
    backgroundColor: skeletonColor,
    borderRadius: 6,
  },
  progressBar: {
    height: 10,
    backgroundColor: skeletonColor,
    borderRadius: 5,
    marginTop: 10,
    marginBottom: 16,
    width: '100%',
  },
  button: {
    backgroundColor: skeletonColor,
    height: 36,
    borderRadius: 8,
    marginTop: 8,
    width: '100%',
  },
});
