import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams } from 'expo-router';
import { getAuth } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { useEffect, useRef, useState } from 'react';
import {
  Image,
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { RewardedAd, RewardedAdEventType, TestIds } from 'react-native-google-mobile-ads';
import HeaderWithBack from '../components/HeaderWithBack';
import { db } from '../FirebaseConfig';
// Rewarded Ad setup
//const adUnitId = __DEV__ ? TestIds.REWARDED : 'ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx';
const adUnitId = __DEV__ ? TestIds.REWARDED : 'ca-app-pub-8635944573998384/8076023805';

export default function PatiPuanAktarma() {
  const { data } = useLocalSearchParams();
  const parsedData = typeof data === 'string' ? JSON.parse(data) : data;

  const [amount, setAmount] = useState('');
  const [collected, setCollected] = useState(parsedData.collected);
  const [thanksVisible, setThanksVisible] = useState(false);

  const goal = parsedData.goal;
  const progress = collected / goal;

  const [lastTransferred, setLastTransferred] = useState(0);
  const [userPatiPuan, setUserPatiPuan] = useState<number | null>(null);
  const [rewardedLoaded, setRewardedLoaded] = useState(false);
  const rewardedRef = useRef(RewardedAd.createForAdRequest(adUnitId));

  useEffect(() => {
    if (rewardedRef.current && rewardedLoaded) {
      return;
    }
    // Recreate the rewarded ad instance every time the page is entered
    rewardedRef.current = RewardedAd.createForAdRequest(adUnitId);
    setRewardedLoaded(false);
    const unsubscribeLoaded = rewardedRef.current.addAdEventListener(RewardedAdEventType.LOADED, () => {
      console.log('Rewarded ad loaded');
      setRewardedLoaded(true);
    });
    const unsubscribeEarned = rewardedRef.current.addAdEventListener(
      RewardedAdEventType.EARNED_REWARD,
      async reward => {
        // Transfer 100 PatiPuan to kumbara only
        await transferRewardedPatiPuanToKumbara();
        console.log('User earned reward of ', reward);
      },
    );
    console.log('Rewarded and loaded again');
    rewardedRef.current.load();
    // Unsubscribe from events on unmount
    return () => {
      unsubscribeLoaded();
      unsubscribeEarned();
    };
  }, []);

  useEffect(() => {                           // Fetch user's current patiPuan from Firestore on mount
    const fetchUserPatiPuan = async () => {
      const user = getAuth().currentUser;
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userRef);
        if (userDoc.exists() && typeof userDoc.data().patiPuan === 'number') {
          setUserPatiPuan(userDoc.data().patiPuan);
        } else {
          setUserPatiPuan(0);
        }
      }
    };
    fetchUserPatiPuan();
  }, []);

  // Transfer 100 PatiPuan to kumbara only
  const transferRewardedPatiPuanToKumbara = async () => {
    const numericAmount = 100;
    setCollected((prev: number) => Math.min(prev + numericAmount, goal));
    setLastTransferred(numericAmount);
    setThanksVisible(true);
    try {
      // Update kumbara's collected amount
      if (parsedData && parsedData.id) {
        const kumbaraRef = doc(db, 'kumbaras', parsedData.id);
        const kumbaraDoc = await getDoc(kumbaraRef);
        let currentCollected = 0;
        if (kumbaraDoc.exists() && typeof kumbaraDoc.data().collected === 'number') {
          currentCollected = kumbaraDoc.data().collected;
        }
        const newCollected = Math.min(currentCollected + numericAmount, goal);
        await updateDoc(kumbaraRef, { collected: newCollected });
      }
      // Update user's totalPatiPuanTransferred in Firestore and AsyncStorage
      const user = getAuth().currentUser;
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userRef);
        let firestoreTotal = 0;
        if (userDoc.exists() && typeof userDoc.data().totalPatiPuanTransferred === 'number') {
          firestoreTotal = userDoc.data().totalPatiPuanTransferred;
        }
        const newTotal = firestoreTotal + numericAmount;
        await updateDoc(userRef, { totalPatiPuanTransferred: newTotal });
        await AsyncStorage.setItem('totalPatiPuanTransferred', newTotal.toString());
      }
    } catch (error) {
      console.error('Kumbara veya kullanıcı güncellenemedi:', error);
    }
    // Reload ad for next time
    //setRewardedLoaded(false);
    rewardedRef.current.load();
  };

 const handleTransfer = async () => {
  const numericAmount = parseInt(amount);
  if (!isNaN(numericAmount) && numericAmount > 0 && userPatiPuan !== null) {
    if (numericAmount > userPatiPuan) {
      alert(`Yeterli CanPuan yok! Mevcut: ${userPatiPuan.toLocaleString()}`);
      return;
    }
    setCollected((prev: number) => Math.min(prev + numericAmount, goal));
    setAmount('');
    setLastTransferred(numericAmount);
    setThanksVisible(true);

    try {                                    //Update Firestore user patipuan and total transferred
      const user = getAuth().currentUser;
      let newTotal = numericAmount;
      let newPatiPuan = userPatiPuan - numericAmount;
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userRef);
        let firestoreTotal = 0;
        if (userDoc.exists() && typeof userDoc.data().totalPatiPuanTransferred === 'number') {
          firestoreTotal = userDoc.data().totalPatiPuanTransferred;
        }
        newTotal = firestoreTotal + numericAmount;
        await updateDoc(userRef, {
          totalPatiPuanTransferred: newTotal,
          patiPuan: newPatiPuan,
        });
        if (parsedData && parsedData.id) {                      //Update Firestore kumbara's collected amount
          const kumbaraRef = doc(db, 'kumbaras', parsedData.id);
          const kumbaraDoc = await getDoc(kumbaraRef);
          let currentCollected = 0;
          if (kumbaraDoc.exists() && typeof kumbaraDoc.data().collected === 'number') {
            currentCollected = kumbaraDoc.data().collected;
          }
          const newCollected = Math.min(currentCollected + numericAmount, goal);
          await updateDoc(kumbaraRef, { collected: newCollected });
        }
      }
      await AsyncStorage.setItem('totalPatiPuanTransferred', newTotal.toString());  //Update AsyncStorage of user
      await AsyncStorage.setItem('patiPuan', newPatiPuan.toString());
      setUserPatiPuan(newPatiPuan);
    } catch (error) {
      console.error('Toplam CanPuan veya kumbara güncellenemedi:', error);
    }
  }
};

  return (
    <View style={styles.container}>
      <HeaderWithBack />
      <ScrollView contentContainerStyle={styles.content}>
        <ImageBackground
          source={{ uri: parsedData.image }}
          style={styles.image}
          imageStyle={styles.imageStyle}
        >
          <View style={styles.overlay}>
            <Text style={styles.title}>{parsedData.title}</Text>
          </View>
        </ImageBackground>

        <View style={styles.info}>
          <View style={styles.row}>
            <Text style={styles.label}>Toplanan</Text>
            <Text style={styles.value}>{collected.toLocaleString()} CanPuan</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Gereken</Text>
            <Text style={styles.value}>{goal.toLocaleString()} CanPuan</Text>
          </View>
          
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>

          <Text style={styles.inputLabel}>Lütfen aktarmak istediğiniz miktarı yazın</Text>
          <TextInput
            style={styles.input}
            placeholder="Örn: 10000"
            placeholderTextColor="#888"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />

          <TouchableOpacity style={styles.button} onPress={handleTransfer}>
            <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
            <Text style={styles.buttonText}>CanPuan Aktar </Text>
            <Image source={require('../assets/images/main-logo.png')} style={{width: 30, height: 30, resizeMode: 'contain', marginTop: 5}} />
          </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonAlt}
            onPress={() => {
              if (rewardedLoaded) {
                //setRewardedLoaded(false); // Prevent double tap
                rewardedRef.current.show();
                setRewardedLoaded(false); // Prevent double tap
              } else {
                alert('Reklam yükleniyor, lütfen tekrar deneyin.');
              }
            }}
          >
            <Text style={styles.buttonText}>Reklam İzle ve CanPuan Aktar 🎬</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* 🎉 Teşekkürler Popup */}
     <Modal visible={thanksVisible} transparent animationType="fade">
  <View style={styles.modalOverlay}>
    <View style={styles.modalContent}>
      <Text style={styles.modalTitle}>🎉 Puanların için teşekkürler!</Text>
      <Text style={styles.subText}>
        {lastTransferred.toLocaleString()} CanPuan aktardın, teşekkürler!
      </Text>
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => setThanksVisible(false)}
      >
        <Text style={styles.closeButtonText}>Kapat</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 16 },
  image: {
    height: 220,
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  imageStyle: {
    borderRadius: 16,
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 12,
  },
  title: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  info: {
    marginTop: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    color: '#666',
  },
  value: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  progressBar: {
    height: 12,
    backgroundColor: '#eee',
    borderRadius: 6,
    marginTop: 10,
    marginBottom: 24,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3498DB',
    borderRadius: 6,
  },
  inputLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#000',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#3498DB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonAlt: {
    backgroundColor: '#FFD166',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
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
    marginBottom: 16,
    textAlign: 'center',
  },
  closeButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 20,
    marginTop: 12,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  subText: {
  fontSize: 16,
  color: '#333',
  marginTop: 8,
  marginBottom: 12,
  textAlign: 'center',
},
});
