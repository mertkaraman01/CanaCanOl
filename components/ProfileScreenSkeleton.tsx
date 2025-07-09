import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function ProfileScreenSkeleton() {
  return (
    <View style={styles.container}>
      {/* Edit button skeleton */}
      <View style={styles.editButton} />
      {/* Title skeleton */}
      <View style={styles.title} />
      {/* Subtitle skeleton */}
      <View style={styles.subtitle} />
      {/* Profile cards skeleton */}
      <View style={styles.cardsRow}>
        <View style={styles.profileCard} />
        <View style={styles.profileCard} />
      </View>
      {/* Dost Doyurma skeleton */}
      <View style={styles.dostDoyurma} />
      {/* Logout button skeleton */}
      <View style={styles.logoutButton} />
    </View>
  );
}

const skeletonColor = '#e0e0e0';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    paddingTop: 0,
  },
  editButton: {
    alignSelf: 'flex-end',
    width: 70,
    height: 32,
    borderRadius: 20,
    backgroundColor: skeletonColor,
    marginBottom: 16,
    marginTop: 8,
  },
  title: {
    height: 32,
    width: '60%',
    backgroundColor: skeletonColor,
    borderRadius: 8,
    alignSelf: 'center',
    marginTop: 30,
    marginBottom: 10,
  },
  subtitle: {
    height: 20,
    width: '40%',
    backgroundColor: skeletonColor,
    borderRadius: 8,
    alignSelf: 'center',
    marginBottom: 30,
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 10,
    marginBottom: 30,
    gap: 12,
  },
  profileCard: {
    width: 160,
    height: 140,
    backgroundColor: skeletonColor,
    borderRadius: 16,
    marginRight: 12,
  },
  dostDoyurma: {
    height: 48,
    width: '100%',
    backgroundColor: skeletonColor,
    borderRadius: 12,
    marginBottom: 30,
  },
  logoutButton: {
    width: '90%',
    height: 48,
    backgroundColor: skeletonColor,
    borderRadius: 15,
    alignSelf: 'center',
    marginTop: 15,
  },
});
