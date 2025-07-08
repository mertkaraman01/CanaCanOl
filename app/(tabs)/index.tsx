import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { db } from '../../FirebaseConfig';
import Header from '../../components/Header';
import KumbaraCard from '../../components/KumbaraCard';
import PatiliDukkanCard from '../../components/PatiliDukkanCard';
import StoryView from '../../components/StoryView';

const kumbaraList = [
  {
    id: '1',
    image: 'https://picsum.photos/400/200?random=1',
    title: 'Yataş Bedding 6. İzle ve Besle Kumbarası',
    collected: 477179959,
    goal: 600000000,
  },
  {
    id: '2',
    image: 'https://picsum.photos/400/200?random=2',
    title: 'Birey Eğitim Kurumları 5. İzle ve Besle Kumbarası',
    collected: 287501816,
    goal: 600000000,
  },
];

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
];

const newsList = [
  {
    id: '1',
    image: 'https://picsum.photos/400/200?random=101',
    title: 'Sokaktaki Patiler İçin Yeni Kampanya!',
    subDescription:  'Sokaktaki dostlarımız için başlattığımız kampanya büyük ilgi gördü. Haydi destek olmaya!',
    mainDescription:'Yeni kampanya ile yüzlerce pati doyacak.',
     
  },
  {
    id: '2',
    image: 'https://picsum.photos/400/200?random=102',
    title: 'Gönüllü Etkinliği',
    subDescription: 'Bu hafta sonu gönüllülerimizle birlikte barınak ziyaretleri yapacağız. Katılmak isteyenleri bekliyoruz!',
    mainDescription:'Barınaklara birlikte yardım eli uzatıyoruz.',
      
  },
];

export default function HomeScreen() {
  const [nickname, setNickname] = useState('');
  const [welcomeModalVisible, setWelcomeModalVisible] = useState(false);
  const router = useRouter();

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

  return (
    <>
      <ScrollView style={styles.container}>
        <Header />
        <StoryView />

        <Text style={styles.sectionTitle}>Öne Çıkan Kumbaralar</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {kumbaraList.map((item) => (
            <KumbaraCard key={item.id} data={item} />
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Patili Dükkan</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {shopItems.map((item) => (
            <PatiliDukkanCard key={item.id} item={item} />
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Bizden Haberler</Text>
        <ScrollView style={styles.newsContainer}>
          {newsList.map((news) => (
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
          ))}
        </ScrollView>
      </ScrollView>

      {/* Hoşgeldin Modal */}
      <Modal visible={welcomeModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>👋 Hoşgeldin, {nickname}!</Text>
            <TouchableOpacity style={styles.saveButton} onPress={() => setWelcomeModalVisible(false)}>
              <Text style={styles.saveButtonText}>Kapat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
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
