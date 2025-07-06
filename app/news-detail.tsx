import { useLocalSearchParams } from 'expo-router';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import HeaderWithBack from '../components/HeaderWithBack';

export const navigationOptions = {
  headerShown: false,
};

export default function NewsDetailScreen() {
  const params = useLocalSearchParams();
  const rawImage = params.image;
  const image = Array.isArray(rawImage) ? rawImage[0] : rawImage;
  const title = Array.isArray(params.title) ? params.title[0] : params.title;
  const mainDescription = Array.isArray(params.mainDescription) ? params.mainDescription[0] : params.mainDescription;
const subDescription = Array.isArray(params.subDescription) ? params.subDescription[0] : params.subDescription;

  return (
    <View style={styles.container}>
      <HeaderWithBack />
      <ImageBackground source={{ uri: image }} style={styles.image} imageStyle={styles.imageStyle}>
        <View style={styles.overlay}>
          <Text style={styles.title}>{title}</Text>
        </View>
      </ImageBackground>
     <View style={styles.content}>
  <Text style={styles.description}>{mainDescription}</Text>
  <Text style={[styles.description, { marginTop: 10, color: '#666' }]}>{subDescription}</Text>
</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
 image: {
  height: 200,
  justifyContent: 'flex-end',
  borderTopLeftRadius: 16,
  borderTopRightRadius: 16,
  borderBottomLeftRadius: 16,
  borderBottomRightRadius: 16,
  marginTop: 16,
  marginLeft: 16,
  marginRight: 16,
  overflow: 'hidden', // 🔥 Bu çok önemli, köşe dışına taşan her şeyi keser
},
  imageStyle: {
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 12,
  },
  title: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  content: {
    padding: 16,
  },
  description: {
    fontSize: 16,
    color: '#333',
  },
});
