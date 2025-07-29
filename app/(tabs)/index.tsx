import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, setDoc } from 'firebase/firestore';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { db } from '../../FirebaseConfig';
import Header from '../../components/Header';
import HomeScreenSkeleton from '../../components/HomeScreenSkeleton';
import KumbaraCard from '../../components/KumbaraCard';
import PatiliDukkanCard from '../../components/PatiliDukkanCard';
import StoryView from '../../components/StoryView';

const shopItems = [
  {
    id: '1',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 80000,
    price: '79,99 ₺',
  },
  {
    id: '2',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 100000,
    price: '89,99 ₺',
  },
  {
    id: '3',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 300000,
    price: '279,99 ₺',
  },
  {
    id: '4',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 1000000,
    price: '599,99 ₺',
  },
  {
    id: '5',
    image: 'https://cdn-icons-png.flaticon.com/512/616/616408.png',
    points: 1500000,
    price: '799,99 ₺',
  },
];

export default function HomeScreen() {
  const [nickname, setNickname] = useState('');
  const [welcomeModalVisible, setWelcomeModalVisible] = useState(false);
  const [pendingUserId, setPendingUserId] = useState<string | null>(null);
  const [pendingUserEmail, setPendingUserEmail] = useState<string | null>(null);
  const [showNameModal, setShowNameModal] = useState(false);
  const [name, setName] = useState('');
  type Kumbara = {
    id: string;
    image: string;
    title: string;
    collected: number;
    goal: number;
  };
  type News = {
    id: string;
    image: string;
    title: string;
    subDescription: string;
    mainDescription: string;
  };
  const [kumbaraList, setKumbaraList] = useState<Kumbara[]>([]);
  const [newsList, setNewsList] = useState<News[]>([]);
  const [loadingNews, setLoadingNews] = useState(true);
  const router = useRouter();
  // Fetch kumbaraList from Firestore
  const fetchKumbaras = useCallback(async () => {
    try {
      const kumbaraCol = collection(db, 'kumbaras');
      const kumbaraSnapshot = await getDocs(kumbaraCol);
      const kumbaraArr = kumbaraSnapshot.docs.map(docSnap => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            image: data.image,
            title: data.title,
            collected: data.collected,
            goal: data.goal,
            highlighted: data.highlighted,
          };
        }).filter(kumbara => kumbara.highlighted === true);
      setKumbaraList(kumbaraArr);
    } catch (e: any) {
      if (
        e && (
          (e.code && e.code === 'permission-denied') ||
          (typeof e.message === 'string' && e.message.includes('Missing or insufficient permissions'))
        )
      ) {
        setKumbaraList([]);
        return;
      }
      console.error('Kumbara fetch error:', e);
      setKumbaraList([]);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchKumbaras();
    }, [fetchKumbaras])
  );
  // Fetch news from Firestore
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const newsCol = collection(db, 'news');
        const newsSnapshot = await getDocs(newsCol);
        const newsArr = newsSnapshot.docs.map(docSnap => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            image: data.image,
            title: data.title,
            subDescription: data.subDescription,
            mainDescription: data.mainDescription,
          };
        });
        setNewsList(newsArr);
      } catch (e: any) {
        if (
          e && (
            (e.code && e.code === 'permission-denied') ||
            (typeof e.message === 'string' && e.message.includes('Missing or insufficient permissions'))
          )
        ) {
          setNewsList([]);
          return;
        }
        console.error('News fetch error:', e);
        setNewsList([]);
      } finally {
        setLoadingNews(false);
      }
    };
    fetchNews();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(getAuth(), async (user) => {
      if (user) {
        // Try to get nickname from AsyncStorage first
        let storedName = await AsyncStorage.getItem('nickname');
        console.log('Async Stored nickname:', storedName);
        if (!storedName) {
          // Fetch from Firestore if not in AsyncStorage
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            storedName = userDoc.data().name;
            await AsyncStorage.setItem('nickname', storedName || '');
          }
          else {
            console.log('User document not found in Firestore');
            setPendingUserId(user.uid);
            setPendingUserEmail(user.email);
            setShowNameModal(true);
          }
        }
        setNickname(storedName || '');
        // Show welcome modal if not shown today
        const today = new Date().toISOString().split('T')[0];
        const seenToday = await AsyncStorage.getItem(`welcomeShown_${today}`);
        if (!seenToday) {
          setWelcomeModalVisible(true);
          await AsyncStorage.setItem(`welcomeShown_${today}`, 'true');
        }
      } else {
        router.replace('/signIn');
      }
    });
    return () => unsubscribe();
  }, [router]);
  
  const handleSaveName = async () => {               //save name and create user document in Firestore
      if (!name.trim() || !pendingUserId) return;
      try {
        await setDoc(doc(db, 'users', pendingUserId), {
          name,
          email: pendingUserEmail,
          totalFriendsInvited: 0,
          totalPatiPuanTransferred: 0,
          patiPuan: 0,
          favoriteKumbaras: [],
        });
        setShowNameModal(false);
        router.replace('/(tabs)');
      } catch (error: any) {
        alert('Kullanıcı kaydedilemedi: ' + error.message);
      }
    };
  return (
    <>
      {loadingNews ? (
        <ScrollView style={styles.container}>
          <Header />
          <HomeScreenSkeleton />
        </ScrollView>
      ) : (
        <ScrollView style={styles.container}>
          <Header />
          <StoryView />

          <Text style={styles.sectionTitle}>Öne Çıkan Kumbaralar</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {kumbaraList.length === 0
                ? <Text style={{ marginLeft: 16 }}>Hiç kumbara bulunamadı.</Text>
                : kumbaraList.map((item) => (
                    <KumbaraCard key={item.id} data={item} />
                  ))
            }
          </ScrollView>

          <View style={styles.dukkanTitleRow}>
            <Text style={styles.dukkanTitle}>Patili Dükkan</Text>
            <TouchableOpacity onPress={() => router.replace('/dukkan')}>
              <Text style={styles.seeAllText}>Tümünü Gör</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {shopItems.map((item) => (
              <PatiliDukkanCard key={item.id} item={item} />
            ))}
          </ScrollView>

          <Text style={styles.sectionTitle}>Bizden Haberler</Text>
          <ScrollView style={styles.newsContainer}>
            {newsList.length === 0
              ? <Text style={{ marginLeft: 16 }}>Hiç haber bulunamadı.</Text>
              : newsList.map((news) => (
                  <TouchableOpacity
                    key={news.id}
                    onPress={() =>
                      router.push({
                        pathname: '/news-detail',
                        params: {
                          title: news.title,
                          image: news.image,
                          mainDescription: news.mainDescription,
                          subDescription: news.subDescription,
                        },
                      })
                    }
                  >
                    <View style={styles.newsCard}>
                      <ImageBackground
                        source={{ uri: news.image }}
                        style={styles.newsImage}
                        imageStyle={{ borderRadius: 12 }}
                      >
                        <View style={styles.newsOverlay}>
                          <Text style={styles.newsTitle}>{news.title}</Text>
                          <Text style={styles.newsDescription}>{news.mainDescription}</Text>
                        </View>
                      </ImageBackground>
                    </View>
                  </TouchableOpacity>
                ))
            }
          </ScrollView>
        </ScrollView>
      )}

      {/* Hoşgeldin Modal */}
      <Modal visible={welcomeModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>👋 Hoşgeldin {nickname}!</Text>
            <TouchableOpacity style={styles.saveButton} onPress={() => setWelcomeModalVisible(false)}>
              <Text style={styles.saveButtonText}>Kapat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Name Modal */}
      <Modal visible={showNameModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Adınızı girin</Text>
            <TextInput
              style={styles.input}
              placeholder="Adınız"
              placeholderTextColor="#888"
              value={name}
              onChangeText={setName}
            />
            <TouchableOpacity style={styles.saveButton} onPress={handleSaveName}>
              <Text style={styles.saveButtonText}>Kaydet</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  dukkanTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    marginLeft: 16,
    marginRight: 16,
  },
  dukkanTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  seeAllText: {
    color: '#F46262',
    fontWeight: 'bold',
    fontSize: 15,
    marginRight: 2,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginLeft: 16,
  },
  horizontalScroll: {
    paddingLeft: 16,
    paddingVertical: 10,
  },
  newsContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  newsCard: {
    marginBottom: 16,
  },
  newsImage: {
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  newsOverlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  newsTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  newsDescription: {
    color: '#eee',
    fontSize: 14,
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 12,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  input: {
    width: '100%',
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 10,
    marginBottom: 12,
    borderRadius: 8,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
