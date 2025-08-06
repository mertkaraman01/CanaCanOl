import { router } from 'expo-router';
import { GoogleAuthProvider, sendPasswordResetEmail, signInWithCredential, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { Image, Modal, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../FirebaseConfig';

import { GoogleSignin } from '@react-native-google-signin/google-signin';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [forgotModalVisible, setForgotModalVisible] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [showNameModal, setShowNameModal] = useState(false);
  const [name, setName] = useState('');
  const [pendingUserId, setPendingUserId] = useState<string | null>(null);

  // Initialize Google Sign-In SDK for native sign-in
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '322596565575-v2pp48fo3tngblvtrf713tf16n52rcf8.apps.googleusercontent.com', // client_type: 3 from google-services.json
    });
  }, []);

  // Native Google sign-in handler
  const handleGoogleSignIn = async () => {
    try {
      // Check if your device supports Google Play
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      // Get the user's ID token
      const signInResult = await GoogleSignin.signIn();
      const idToken = signInResult.data?.idToken;
      if (!idToken) {
        throw new Error('Lütfen tekrar deneyin.');
      }
      // Create a Google credential with the token
      const googleCredential = GoogleAuthProvider.credential(idToken);
      // Sign-in the user with the credential
      const userCredential = await signInWithCredential(auth, googleCredential);
      // Check if Firestore user exists
      const userId = userCredential.user.uid;
      const userDocRef = doc(db, 'users', userId);
      const userDoc = await getDoc(userDocRef);
      if (!userDoc.exists()) {
        await setDoc(userDocRef, {
          name: userCredential.user.displayName || '',
          email: userCredential.user.email,
          totalFriendsInvited: 0,
          totalPatiPuanTransferred: 0,
          patiPuan: 0,
          favoriteKumbaras: [],
        });
      }
      router.replace('/(tabs)');
    } catch (error: any) {
      alert('Google ile giriş başarısız. ' + (error.message || error));
    }
  };

  const signIn = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      if (userCredential && userCredential.user) {
        if (userCredential.user.emailVerified) {
          // Check if Firestore user exists
          const userId = userCredential.user.uid;
          const userDocRef = doc(db, 'users', userId);
          const userDoc = await getDoc(userDocRef);
          if (!userDoc.exists()) {
            setPendingUserId(userId);
            setShowNameModal(true);
          } else {
            router.replace('/(tabs)');
          }
        } else {
          await signOut(auth);
          alert('Lütfen e-posta adresinizi doğrulayın.');
        }
      }
    } catch (error: any) {
      console.log(error);
      if (error.code === 'auth/invalid-email') {
        alert('Geçersiz e-posta adresi.');
      } else if (error.code === 'auth/missing-password') {
        alert('Şifre gerekli.');
      } else if (error.code === 'auth/invalid-credential') {
        alert('E-posta veya Şifre hatalı.');
      } else {
        alert('Giriş başarısız: ' + error.message);
      }
    }
  };

  const handleSaveName = async () => {               //save name and create user document in Firestore
    if (!name.trim() || !pendingUserId) return;
    try {
      await setDoc(doc(db, 'users', pendingUserId), {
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

  const handleForgotPassword = () => {
    setForgotModalVisible(true);
    setForgotEmail('');
  };

  const handleSendResetEmail = async () => {
    if (!forgotEmail) {
      alert('Lütfen e-posta adresinizi girin.');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, forgotEmail);
      alert('Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.');
      setForgotModalVisible(false);
    } catch (error: any) {
      if (error.code === 'auth/invalid-email') {
        alert('Geçersiz e-posta adresi.');
      } else if (error.code === 'auth/user-not-found') {
        alert('Bu e-posta ile kayıtlı kullanıcı bulunamadı.');
      } else {
        alert('Şifre sıfırlama başarısız: ' + error.message);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>CanaCanOl</Text>
      <TextInput style={styles.textInput} autoCapitalize="none" placeholder="örnek@gmail.com" placeholderTextColor="#888" value={email} onChangeText={setEmail} />
      <TextInput style={styles.textInput} placeholder="Şifre" placeholderTextColor="#888" value={password} onChangeText={setPassword} secureTextEntry/>
      <TouchableOpacity style={styles.button} onPress={signIn}>
        <Text style={styles.text}>Giriş yap</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.googleButton} onPress={handleGoogleSignIn}>
        <View style={styles.googleContent}>
          <View style={styles.googleLogoContainer}>
            <Image source={require('../assets/images/google-logo.png')} style={{ width: 40, height: 40 }} resizeMode="contain" />
          </View>
          <Text style={styles.googleButtonText}>Google ile Giriş Yap</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => router.replace('/signUp')}>
        <Text style={styles.text}>Hesap Oluştur</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, { backgroundColor: '#4CAF50' }]} onPress={handleForgotPassword}>
        <Text style={styles.text}>Şifremi Unuttum</Text>
      </TouchableOpacity>

      {/* Forgot Password Modal */}
      <Modal visible={forgotModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Şifre Sıfırlama</Text>
            <TextInput
              style={styles.textInput}
              placeholder="E-posta adresinizi girin"
              placeholderTextColor="#888"
              value={forgotEmail}
              onChangeText={setForgotEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <TouchableOpacity style={[styles.button, { backgroundColor: '#4CAF50', marginVertical: 0 }]} onPress={handleSendResetEmail}>
              <Text style={styles.text}>Sıfırlama Linki Gönder</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, { backgroundColor: '#FF0000', marginVertical: 15 }]} onPress={() => setForgotModalVisible(false)}>
              <Text style={styles.text}>İptal</Text>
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
              style={styles.textInput}
              placeholder="Adınız"
              placeholderTextColor="#888"
              value={name}
              onChangeText={setName}
            />
            <TouchableOpacity style={[styles.button, { backgroundColor: '#4CAF50', marginVertical: 0 }]} onPress={handleSaveName}>
              <Text style={styles.text}>Kaydet</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
    width: '85%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#3498DB',
  },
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
    color: '#3498DB',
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
    backgroundColor: '#3498DB',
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
  text: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  googleButton: {
    width: '90%',
    marginVertical: 15,
    backgroundColor: '#f2f2f2', // Match the gray of the logo background
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#dadce0',
    flexDirection: 'row',
    shadowColor: '#f2f2f2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  googleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: 12,
  },
  googleLogoContainer: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  googleButtonText: {
    color: '#3C4858',
    fontSize: 18,
    fontWeight: '600',
  },
});
