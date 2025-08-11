import React from 'react';
import { Image, StatusBar, StyleSheet, Text, View } from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3498DB" />

      <View style={styles.titleWrapper}>
    <Image source={require('../assets/images/main-logo.png')} style={styles.logo} />
    <Text style={styles.title}>CanaCanOl</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#3498DB',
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
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 7,
    height: 60,
  },
  logo: {
    width: 56,
    height: 56,
    marginRight: 1,
    resizeMode: 'contain',
    alignSelf: 'flex-start',
  },
  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 5,
  },
});
