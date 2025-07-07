import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth } from '../FirebaseConfig';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const signUp = async () => {
    try {
        const user = await createUserWithEmailAndPassword(auth, email, password);
        if (user) router.replace('/(tabs)'); // Redirect to home screen on successful sign-up
    } catch (error: any) {
        console.log(error)
        alert('Sign up failed: ' + error.message);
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
      <TextInput style={styles.textInput} placeholder="örnek@gmail.com" value={email} onChangeText={setEmail} />
      <TextInput style={styles.textInput} placeholder="Şifre" value={password} onChangeText={setPassword} secureTextEntry/>
      <TouchableOpacity style={styles.button} onPress={signUp}>
        <Text style={styles.text}>Üye Ol</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFA', // A softer white for a modern, minimalist background
  },
  title: {
    fontSize: 28,
    fontWeight: '800', // Extra bold for emphasis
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
  }
});
