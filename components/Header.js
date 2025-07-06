import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#F46262" />

      <View style={styles.titleWrapper}>
        <Text style={styles.icon}>🐾</Text>
        <Text style={styles.title}>CanaCanOl</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F46262',
    paddingTop: StatusBar.currentHeight || 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 6,
    height: 100,
  },
  titleWrapper: {
    marginTop: 20,
    flexDirection: 'row', // 🔥 yatay hizalama
    alignItems: 'center',
    paddingLeft: 7,
  },
  icon: {
    fontSize: 24,
    marginRight: 10,
    color: '#fff',
  },
  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
});
