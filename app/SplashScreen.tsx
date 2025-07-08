//import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

const SplashScreen = () => {
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const letters = 'CanaCanOl'.split('');
  const animatedValues = useRef(letters.map(() => new Animated.Value(0))).current;

  useEffect(() => {
 /*const clearAllTestData = async () => {
     try {
       await AsyncStorage.clear();
       console.log('✅ Tüm veriler temizlendi');
     } catch (e) {
       console.error('❌ Temizleme hatası:', e);
     }
   };

   clearAllTestData();*/

    // Logo fade-in
    Animated.timing(logoOpacity, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Text animasyonu sırayla
    Animated.stagger(
      100,
      animatedValues.map(anim =>
        Animated.timing(anim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        })
      )
    ).start();
  },);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/616/616408.png' }}
        style={[styles.logo, { opacity: logoOpacity }]}
        resizeMode="contain"
      />

      <View style={styles.textRow}>
        {letters.map((char, index) => (
          <Animated.Text
            key={index}
            style={[
              styles.letter,
              {
                opacity: animatedValues[index],
                transform: [
                  {
                    translateX: animatedValues[index].interpolate({
                      inputRange: [0, 1],
                      outputRange: [-10, 0], // soldan sağa kayma
                    }),
                  },
                ],
              },
            ]}
          >
            {char}
          </Animated.Text>
        ))}
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  textRow: {
    flexDirection: 'row',
  },
  letter: {
    fontSize: 28,
    color: '#F46262',
    fontWeight: 'bold',
  },
});
