import { Video } from 'expo-av';
import { useFocusEffect } from 'expo-router';
import { collection, getDocs } from 'firebase/firestore';
import React, { useCallback, useState } from 'react';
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
import { db } from '../FirebaseConfig';

const screenWidth = Dimensions.get('window').width;
//const screenHeight = Dimensions.get('window').height;

export default function StoryView() {
  const [visible, setVisible] = useState(false);
  const [activeMedia, setActiveMedia] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStories = useCallback(async () => {
    setLoading(true);
    try {
      const storiesCol = collection(db, 'stories');
      const storiesSnapshot = await getDocs(storiesCol);
      const storiesArr = storiesSnapshot.docs.map(docSnap => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          title: data.title,
          icon: data.icon,
          media: data.media || [],
        };
      });
      setStories(storiesArr);
    } catch (e) {
      console.error('Stories fetch error:', e);
      setStories([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchStories();
    }, [fetchStories])
  );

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
      {loading ? (
        <View style={styles.storyRow}>
        {Array.from({ length: 3 }).map((_, idx) => (
          <View key={idx} style={styles.storyCircle} />
        ))}
        </View>
      ) : (
        <FlatList
          data={stories}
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
      )}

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
    borderColor: '#3498DB',
  },
  icon: {
    fontSize: 30,
  },
  storyRow: {
    flexDirection: 'row',
    marginLeft: 16,
    marginBottom: 20,
  },
  storyCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#e0e0e0',
    marginRight: 16,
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
