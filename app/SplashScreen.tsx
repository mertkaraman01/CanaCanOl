//import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

const SplashScreen = () => {
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const letters = 'CanaCanOl'.split('');
  const animatedValues = useRef(letters.map(() => new Animated.Value(0))).current;

  useEffect(() => {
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
        source={require('../assets/images/main-logo.png')}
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
    width: 160,
    height: 160,
  },
  textRow: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  letter: {
    fontSize: 28,
    color: '#3498DB',
    fontWeight: 'bold',
  },
});
