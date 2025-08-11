import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ProfileCardProps {
  icon: ImageSourcePropType;
  title: string;
  subtitle: string;
  buttonText: string;
  onPress: () => void;
}

export default function ProfileCard({ icon, title, subtitle, buttonText, onPress }: ProfileCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <Image source={icon} style={styles.icon} resizeMode="contain" />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 160,
    height: 240,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 12,
    marginTop: 4,
    marginHorizontal: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
    overflow: 'visible', // 🔧 Üst kesilmeyi engeller
  },
  cardContent: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 8,
  },
  icon: {
    width: 120,
    height: 120,
    alignSelf: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#444',
    marginTop: 4,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#3498DB',
    width: '100%',
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
