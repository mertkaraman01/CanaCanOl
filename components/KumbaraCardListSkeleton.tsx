import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function KumbaraCardListSkeleton() {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.logoCol} />
        <View style={styles.headerTextCol}>
          <View style={styles.titleSkeleton} />
        </View>
      </View>
      <View style={styles.infoRowVertical}>
        <View style={styles.infoTextSkeleton} />
        <View style={styles.infoTextSkeleton} />
      </View>
      <View style={styles.transferBtn} />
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
    backgroundColor: '#eee',
    marginRight: 18,
  },
  headerTextCol: {
    flex: 1,
    justifyContent: 'center',
    minHeight: 78,
    paddingRight: 8,
  },
  titleSkeleton: {
    width: '90%',
    height: 24,
    backgroundColor: '#eee',
    borderRadius: 6,
    marginBottom: 8,
  },
  favoriteBtn: {
    position: 'absolute',
    top: 0,
    right: 0,
    marginTop: -8,
    marginRight: -8,
    zIndex: 2,
    padding: 4,
  },
  starSkeleton: {
    width: 32,
    height: 32,
    backgroundColor: '#eee',
    borderRadius: 16,
  },
  infoRowVertical: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginBottom: 8,
    marginLeft: 18,
    marginRight: 18,
    gap: 2,
  },
  infoTextSkeleton: {
    width: '70%',
    height: 18,
    backgroundColor: '#eee',
    borderRadius: 4,
    marginBottom: 6,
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
    width: '60%',
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
  },
  transferBtn: {
    backgroundColor: '#eee',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 2,
    width: '100%',
    height: 32,
  },
});
