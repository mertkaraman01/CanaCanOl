import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword, sendEmailVerification, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import React, { useState } from 'react';
import { Modal, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../FirebaseConfig';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showNameModal, setShowNameModal] = useState(false);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [pendingUser, setPendingUser] = useState<any>(null);
  const [name, setName] = useState('');
  const [createdUserId, setCreatedUserId] = useState<string | null>(null);

  const signUp = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      if (userCredential && userCredential.user) {
        await sendEmailVerification(userCredential.user);
        setPendingUser(userCredential.user);
        setCreatedUserId(userCredential.user.uid);
        setShowVerifyModal(true);
      }
    } catch (error: any) {
      console.log(error);
      if (error.code === 'auth/invalid-email') {
        alert('Geçersiz e-posta adresi. Lütfen geçerli bir e-posta girin.');
      } else if (error.code === 'auth/weak-password') {
        alert('Şifre çok zayıf. Şifreniz en az 6 karakter olmalı.');
      } else if (error.code === 'auth/missing-email') {
        alert('E-posta adresi gerekli.');
      } else if (error.code === 'auth/missing-password') {
        alert('Şifre gerekli.');
      } else if (error.code === 'auth/email-already-in-use') {
        alert('Bu e-posta adresi zaten kullanılıyor.');
      } else {
        alert('Kayıt başarısız: ' + error.message);
      }
    }
  };

  const checkEmailVerified = async () => {
    if (!pendingUser) return;
    await pendingUser.reload();
    if (pendingUser.emailVerified) {
      setShowVerifyModal(false);
      setShowNameModal(true);
    } else {
      alert('E-posta adresiniz henüz doğrulanmadı. Lütfen e-postanızı kontrol edin.');
    }
  };

  const handleSaveName = async () => {               //save name and create user document in Firestore
    if (!name.trim() || !createdUserId) return;
    try {
      // Sign the user in to ensure Firestore permissions
      await signInWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, 'users', createdUserId), {
        name,
        email,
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
    <SafeAreaView style={styles.container}>
      <View style={styles.titleWrapper}>
        <TouchableOpacity onPress={() => router.replace('/signIn')}>
          <Ionicons name="arrow-back" size={24} color="#F46262" style={styles.icon} />
        </TouchableOpacity>
      </View>
      <Text style={styles.title}>CanaCanOl</Text>
      <TextInput style={styles.textInput} autoCapitalize="none" placeholder="örnek@gmail.com" placeholderTextColor="#888" value={email} onChangeText={setEmail} />
      <TextInput style={styles.textInput} placeholder="Şifre" placeholderTextColor="#888" value={password} onChangeText={setPassword} secureTextEntry />
      <TouchableOpacity style={styles.button} onPress={signUp}>
        <Text style={styles.text}>Üye Ol</Text>
      </TouchableOpacity>

      {/* Email Verification Modal */}
      <Modal visible={showVerifyModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>E-posta adresinizi doğrulayın</Text>
            <Text style={{ textAlign: 'center', marginBottom: 16 }}>
              Lütfen e-posta adresinize gönderilen doğrulama linkine tıklayın. Doğruladıktan sonra devam edebilirsiniz.
            </Text>
            <TouchableOpacity style={styles.saveButton} onPress={checkEmailVerified}>
              <Text style={styles.saveButtonText}>Doğruladım, devam et</Text>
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 40,
    color: '#F46262',
  },
  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    top: 20,
    left: 5,
  },
  textInput: {
    height: 50,
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EAF6',
    borderWidth: 2,
    borderRadius: 15,
    marginVertical: 15,
    paddingHorizontal: 25,
    fontSize: 16,
    color: '#3C4858',
    shadowColor: '#9E9E9E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  button: {
    width: '90%',
    marginVertical: 15,
    backgroundColor: '#F46262',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5C6BC0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
    elevation: 5,
  },
  icon: {
    fontSize: 60,
    marginRight: 10,
    marginTop: 5,
    color: '#F46262',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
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
});
