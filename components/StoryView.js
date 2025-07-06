import { Video } from 'expo-av';
import React, { useState } from 'react';
import {
    Dimensions,
    FlatList,
    Image,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

const categories = [
  {
    id: '1',
    title: 'Besleme',
    icon: '🐶',
    media: [
      { type: 'image', uri: 'https://picsum.photos/400/600?random=1' },
      { type: 'image', uri: 'https://picsum.photos/400/600?random=2' },
      { type: 'image', uri: 'https://picsum.photos/400/600?random=3' },
      { type: 'video', uri: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    ],
  },
  {
    id: '2',
    title: 'Kısırlaştırma',
    icon: '🐱',
    media: [
      { type: 'image', uri: 'https://picsum.photos/400/600?random=4' },
      { type: 'image', uri: 'https://picsum.photos/400/600?random=5' },
    ],
  },
];

export default function StoryView() {
  const [visible, setVisible] = useState(false);
  const [activeMedia, setActiveMedia] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const openStory = (media) => {
    setActiveMedia(media);
    setActiveIndex(0);
    setVisible(true);
  };

  const closeStory = () => {
    setVisible(false);
    setActiveMedia([]);
    setActiveIndex(0);
  };

  const handlePress = (evt) => {
    const touchX = evt.nativeEvent.locationX;
    if (touchX > screenWidth / 2) {
      // sağa tıklandı
      if (activeIndex < activeMedia.length - 1) {
        setActiveIndex((prev) => prev + 1);
      } else {
        closeStory(); // son fotoğrafsa story'yi kapat
      }
    } else {
      // sola tıklandı
      if (activeIndex > 0) {
        setActiveIndex((prev) => prev - 1);
      } else {
        closeStory(); // ilk fotoğrafsa story'yi kapat
      }
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => openStory(item.media)}>
            <View style={styles.iconWrapper}>
              <Text style={styles.icon}>{item.icon}</Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />

     <Modal visible={visible} transparent={false}>
  <Pressable style={styles.modalContainer} onPress={handlePress}>
    {activeMedia.length > 0 && activeMedia[activeIndex].type === 'image' && (
      <Image
        source={{ uri: activeMedia[activeIndex]?.uri }}
        style={styles.modalImage}
        resizeMode="contain"
      />
    )}

    {activeMedia.length > 0 && activeMedia[activeIndex].type === 'video' && (
      <Video
        source={{ uri: activeMedia[activeIndex]?.uri }}
        style={styles.modalImage}
        resizeMode="contain"
        shouldPlay
        isLooping
        useNativeControls={false}
      />
    )}
  </Pressable>
</Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  list: {
    paddingHorizontal: 10,
  },
  item: {
    alignItems: 'center',
    marginRight: 16,
  },
  iconWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
    borderWidth: 3,
    borderColor: '#F46262',
  },
  icon: {
    fontSize: 30,
  },
  title: {
    fontSize: 12,
    color: '#333',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalImage: {
    width: '100%',
    height: '100%',
  },
});
