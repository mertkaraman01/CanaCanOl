import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import * as Clipboard from 'expo-clipboard';
import { router, useFocusEffect } from 'expo-router';
import { EmailAuthProvider, getAuth, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import React, { useCallback, useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import HeaderWithBack from '../../components/HeaderWithBack';
import ProfileCard from '../../components/ProfileCard';
import ProfileScreenSkeleton from '../../components/ProfileScreenSkeleton';
import { auth, db } from '../../FirebaseConfig';

export default function ProfileScreen() {
  const [nickname, setNickname] = useState('');
  const [nicknameModalVisible, setNicknameModalVisible] = useState(false);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
  const [inviteModalVisible, setInviteModalVisible] = useState(false);
  const [friendCodeModalVisible, setFriendCodeModalVisible] = useState(false);
  const [inviteCode, setInviteCode] = useState('');
  const [friendCode, setFriendCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [totalTransferred, setTotalTransferred] = useState(0);
  const [userId, setUserId] = useState<string | null>(null);
  const [patiPuan, setPatiPuan] = useState(0);
  const [loading, setLoading] = useState(true);

  useFocusEffect(              // Refetch from AsyncStorage or firestore on profile tab focus
    useCallback(() => {
      let isActive = true;
      setLoading(true);
      const fetchData = async () => {
        const user = getAuth().currentUser;
        if (user) {
          setUserId(user.uid);
          let storedName = await AsyncStorage.getItem('nickname');
          let storedTotalPatiPuanSpent = await AsyncStorage.getItem('totalPatiPuanTransferred');
          let storedPatiPuan = await AsyncStorage.getItem('patiPuan');
          let totalSpentValue: number | null = null;
          let patiPuanValue: number | null = null;
          if (storedTotalPatiPuanSpent !== null && !isNaN(parseInt(storedTotalPatiPuanSpent))) {
            totalSpentValue = parseInt(storedTotalPatiPuanSpent);
            console.log('Async Stored totalPatiPuanTransferred:', totalSpentValue);
          }
          if (storedPatiPuan !== null && !isNaN(parseInt(storedPatiPuan))) {
            patiPuanValue = parseInt(storedPatiPuan);
            console.log('Async Stored patiPuan:', patiPuanValue);
          }
          // If either value is missing, fetch from Firestore and set to AsyncStorage
          if (totalSpentValue === null || patiPuanValue === null || !storedName) {
            const userDoc = await getDoc(doc(db, 'users', user.uid));
            if (userDoc.exists()) {
              if (totalSpentValue === null) {
                const firestoreTotal = userDoc.data().totalPatiPuanTransferred;
                if (typeof firestoreTotal === 'number') {
                  await AsyncStorage.setItem('totalPatiPuanTransferred', firestoreTotal.toString());
                  totalSpentValue = firestoreTotal;
                } else {
                  totalSpentValue = 0;
                }
              }
              if (patiPuanValue === null) {
                const firestorePatiPuan = userDoc.data().patiPuan;
                if (typeof firestorePatiPuan === 'number') {
                  await AsyncStorage.setItem('patiPuan', firestorePatiPuan.toString());
                  patiPuanValue = firestorePatiPuan;
                } else {
                  patiPuanValue = 0;
                }
              }
              if (!storedName) {
                storedName = userDoc.data().name;
                await AsyncStorage.setItem('nickname', storedName || '');
              }
            } else {
              if (totalSpentValue === null) totalSpentValue = 0;
              if (patiPuanValue === null) patiPuanValue = 0;
            }
          }
          if (isActive) {
            setNickname(storedName || '');
            setTotalTransferred(totalSpentValue ?? 0);
            setPatiPuan(patiPuanValue ?? 0);
            setLoading(false);
          }
        } else {
          router.replace('/signIn');
        }
      };
      fetchData();
      return () => {
        isActive = false;
      };
    }, [])
  );

  // Show invite code modal
  const openInviteModal = () => {
    if (userId) setInviteCode(userId);
    setInviteModalVisible(true);
  };

  // Show friend code modal
  const openFriendCodeModal = () => {
    setFriendCode('');
    setFriendCodeModalVisible(true);
  };

  // Handle entering a friend's code
  const handleEnterFriendCode = async () => {
    if (!friendCode.trim() || !userId) {
      alert('Kod girilmedi.');
      return;
    }
    if (friendCode === userId) {
      alert('Kendi kodunuzu giremezsiniz.');
      return;
    }
    try {
      // Find friend user by UID
      const friendDocRef = doc(db, 'users', friendCode);
      const friendDoc = await getDoc(friendDocRef);
      if (!friendDoc.exists()) {
        alert('Kod geçersiz.');
        return;
      }
      // Prevent entering any other code if already used one
      const myDocRef = doc(db, 'users', userId);
      const myDoc = await getDoc(myDocRef);
      if (myDoc.exists() && myDoc.data().usedFriendCode) {
        alert('Daha önce bir arkadaş kodu kullandınız, tekrar kod giremezsiniz.');
        return;
      }
      // Add 1000 points to both users
      await updateDoc(friendDocRef, {
        patiPuan: (friendDoc.data().patiPuan || 0) + 1000,
        totalFriendsInvited: (friendDoc.data().totalFriendsInvited || 0) + 1,
      });
      await updateDoc(myDocRef, {
        patiPuan: (myDoc.data()?.patiPuan || 0) + 1000,
        usedFriendCode: friendCode,
      });
      setFriendCodeModalVisible(false);
      alert('Başarılı! Siz ve arkadaşınız 1000 PatiPuan kazandınız.');
      setPatiPuan((myDoc.data()?.patiPuan || 0) + 1000);
    } catch (error: any) {
      alert('Kod kullanılamadı: ' + error.message);
    }
  };
  const handleSave = async () => {
    if (nickname.trim() && userId) {
      await AsyncStorage.setItem('nickname', nickname);
      await updateDoc(doc(db, 'users', userId), { name: nickname });
      setNicknameModalVisible(false);
    }
  };

  const openEditNickname = () => {
    setNicknameModalVisible(true);
  };

  const openChangePassword = () => {
    setPasswordModalVisible(true);
    setNewPassword('');
    setCurrentPassword('');
    setConfirmPassword('');
  };

  const handleChangePassword = async () => {
    if (!currentPassword.trim() || !newPassword.trim() || !confirmPassword.trim()) {
      alert('Tüm alanları doldurun.');
      return;
    }
    if (!newPassword.trim() || newPassword.length < 6) {
      alert('Şifre en az 6 karakter olmalı.');
      return;
    }
    if (currentPassword === newPassword) {
      alert('Yeni şifre, mevcut şifreyle aynı olamaz.');
      return;
    }
    if (newPassword !== confirmPassword) {
      alert('Yeni şifreler uyuşmuyor, lütfen kontrol edin.');
      return;
    }
    try {
      const user = getAuth().currentUser;
      if (user && typeof user.email === 'string') {
        // Re-authenticate user
        const credential = EmailAuthProvider.credential(user.email, currentPassword);
        await reauthenticateWithCredential(user, credential);
        // Update password
        await updatePassword(user, newPassword);
        alert('Şifreniz başarıyla değiştirildi.');
        setPasswordModalVisible(false);
      } else {
        alert('Kullanıcı oturumu bulunamadı.');
      }
    } catch (error: any) {
      if(error.code === 'auth/requires-recent-login') {
        alert('Yakın zamanda giriş yapılmış olması gerekiyor, lütfen çıkış yapıp tekrar giriş yapın.');
      }
      if(error.code === 'auth/invalid-credential') {
        alert('Mevcut şifre yanlış, lütfen tekrar deneyin.');
      } else {
        alert('Şifre değiştirilemedi: ' + error.message);
      }
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <HeaderWithBack />
        <ProfileScreenSkeleton />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <HeaderWithBack />

      <View style={styles.editButtonContainer}>
        <TouchableOpacity style={styles.editButton} onPress={openEditNickname}>
          <Text style={styles.editButtonText}>Düzenle</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.editButton, { marginVertical: 6 }]} onPress={openChangePassword}>
          <Text style={styles.editButtonText}>Şifre Değiştir</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Profil Sayfası</Text>
        <Text style={styles.subtitle}>Kullanıcı Adı: {nickname || '-'}</Text>

        <View style={{ marginTop: 20 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, paddingHorizontal: 0 }}
          >
            <ProfileCard
              icon={{ uri: 'https://cdn-icons-png.flaticon.com/512/616/616408.png' }}
              title={`${patiPuan.toLocaleString()} PatiPuan`}
              subtitle="Aktarmak İçin Hazır"
              buttonText="Aktar"
              onPress={() => router.replace('/kumbaralar')}
            />
            <ProfileCard
              icon={{ uri: 'https://cdn-icons-png.flaticon.com/512/616/616408.png' }}
              title="Henüz Mutlu Patin"
              subtitle="yok"
              buttonText="Hemen Oluştur"
              onPress={() => console.log('Oluştur')}
            />
          </ScrollView>
        </View>

        {/* 🐾 Dost Doyurma Alanı */}
        <View style={styles.dostDoyurmaContainer}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/616/616408.png' }}
            style={styles.patiIcon}
          />
          <Text style={styles.dostDoyurmaText}>
            <Text style={{ fontWeight: 'bold' }}>
              {totalTransferred.toLocaleString()} PatiPuan
            </Text>{' '}
            harcayarak dostlarımızı doyurdun
          </Text>
        </View>
        <View style={styles.logOutContainer}>
        <TouchableOpacity style={[styles.logOutButton, { marginVertical: 6 }]} onPress={openInviteModal}>
            <Text style={styles.editButtonText}>Arkadaş Davet Kodumu Göster</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.logOutContainer}>
        <TouchableOpacity style={[styles.logOutButton, { marginVertical: 6 }]} onPress={openFriendCodeModal}>
            <Text style={styles.editButtonText}>Arkadaş Davet Kodunu Gir</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.logOutContainer}>
        <TouchableOpacity
          style={styles.logOutButton}
          onPress={async () => {
            await auth.signOut();
            await GoogleSignin.signOut(); // Also sign out from Google SDK
            await AsyncStorage.clear();
          }}
        >
          <Text style={styles.logOutText}>Çıkış Yap</Text>
        </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Friend Code Enter Modal */}
      <Modal visible={friendCodeModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Arkadaş Kodunu Gir</Text>
            <TextInput
              style={styles.input}
              placeholder="Arkadaşınızın Davet Kodunu Girin"
              placeholderTextColor="#888"
              value={friendCode}
              onChangeText={setFriendCode}
              autoCapitalize="none"
            />
            <TouchableOpacity style={styles.saveButton} onPress={handleEnterFriendCode}>
              <Text style={styles.saveButtonText}>Kodu Kullan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.saveButton, { backgroundColor: '#FF0000', marginTop: 10 }]} onPress={() => setFriendCodeModalVisible(false)}>
              <Text style={styles.saveButtonText}>İptal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Invite Code Modal */}
      <Modal visible={inviteModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { alignItems: 'center', paddingVertical: 32 }]}> 
            <Text style={[styles.modalTitle, { fontSize: 22, marginBottom: 18 }]}>Davet Kodunuz</Text>
            <View style={{ backgroundColor: '#F5F5F5', borderRadius: 10, padding: 16, marginBottom: 12, width: '90%', alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0' }}>
              <Text selectable style={{ fontSize: 24, fontWeight: 'bold', letterSpacing: 1, color: '#F46262', textAlign: 'left' }}>{inviteCode}</Text>
            </View>
            <Text style={{ fontSize: 16, color: '#333', textAlign: 'center', marginBottom: 20, width: '90%' }}>
              Davet ettiğiniz her arkadaş için <Text style={{ fontWeight: 'bold', color: '#4CAF50' }}>PatiPuan</Text> kazanın!
            </Text>
            <TouchableOpacity style={[styles.saveButton, { width: '90%', marginBottom: 10 }]} onPress={async () => {
              await Clipboard.setStringAsync(inviteCode);
              alert('Kod kopyalandı!');
            }}>
              <Text style={styles.saveButtonText}>Kopyala</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.saveButton, { backgroundColor: '#FF0000', width: '90%' }]} onPress={() => setInviteModalVisible(false)}>
              <Text style={styles.saveButtonText}>Kapat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Name Change Modal */}
      <Modal visible={nicknameModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Kullanıcı adını gir</Text>
            <TextInput
              style={styles.input}
              placeholder="Nickname"
              placeholderTextColor="#888"
              value={nickname}
              onChangeText={setNickname}
            />
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Kaydet</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.saveButton, { backgroundColor: '#FF0000', marginTop: 10 }]} onPress={() => setNicknameModalVisible(false)}>
              <Text style={styles.saveButtonText}>İptal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Password Change Modal */}
      <Modal visible={passwordModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Şifre Değiştir</Text>
            <TextInput
              style={[styles.input, { color: '#333' }]}
              placeholder="Mevcut Şifre"
              placeholderTextColor="#888"
              value={currentPassword}
              onChangeText={setCurrentPassword}
              secureTextEntry
            />
            <TextInput
              style={[styles.input, { color: '#333' }]}
              placeholder="Yeni Şifre"
              placeholderTextColor="#888"
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
            />
            <TextInput
              style={[styles.input, { color: '#333' }]}
              placeholder="Yeni Şifre (Tekrar)"
              placeholderTextColor="#888"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />
            <TouchableOpacity style={styles.saveButton} onPress={handleChangePassword}>
              <Text style={styles.saveButtonText}>Şifreyi Değiştir</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.saveButton, { backgroundColor: '#FF0000', marginTop: 10 }]} onPress={() => setPasswordModalVisible(false)}>
              <Text style={styles.saveButtonText}>İptal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  editButtonContainer: {
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  editButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  logOutButton: {
    width: '90%',
    backgroundColor: '#F46262',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5C6BC0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 5,
    marginTop: 15,
  },
  logOutText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F46262',
    textAlign: 'center',
    marginTop: 30,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 20,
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
  logOutContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 12,
    textAlign: 'center',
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
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  dostDoyurmaContainer: {
    backgroundColor: '#f2f2f2',
    paddingVertical: 20,
    paddingHorizontal: 16,
    marginTop: 20,
    alignItems: 'center',
    borderRadius: 12,
    marginHorizontal: 0,
    flexDirection: 'row',
  },
  patiIcon: {
    width: 32,
    height: 32,
    marginRight: 10,
  },
  dostDoyurmaText: {
  fontSize: 18,
  color: '#333',
  flexShrink: 1,
  flexWrap: 'wrap',
},
});
