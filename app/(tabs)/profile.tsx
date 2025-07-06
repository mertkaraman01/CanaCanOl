import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import React, { useState } from 'react';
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

export default function ProfileScreen() {
  const [nickname, setNickname] = useState('');
  const [nicknameModalVisible, setNicknameModalVisible] = useState(false);
  const [totalTransferred, setTotalTransferred] = useState(0);

  useFocusEffect(
    React.useCallback(() => {
      const loadData = async () => {
        const saved = await AsyncStorage.getItem('nickname');
        if (saved) setNickname(saved);
        else setNicknameModalVisible(true);

        const total = await AsyncStorage.getItem('totalPatiPuanTransferred');
        if (total) setTotalTransferred(parseInt(total));
        else setTotalTransferred(0);
      };

      loadData();
    }, [])
  );

  const handleSave = async () => {
    if (nickname.trim()) {
      await AsyncStorage.setItem('nickname', nickname);
      setNicknameModalVisible(false);
    }
  };

  const openEditNickname = () => {
    setNicknameModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <HeaderWithBack />

      <View style={styles.editButtonContainer}>
        <TouchableOpacity style={styles.editButton} onPress={openEditNickname}>
          <Text style={styles.editButtonText}>Düzenle</Text>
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
              title="0 PatiPuan"
              subtitle="Aktarmak İçin Hazır"
              buttonText="Aktar"
              onPress={() => console.log('Aktar')}
            />
            <ProfileCard
              icon={{ uri: 'https://cdn-icons-png.flaticon.com/512/616/616408.png' }}
              title="Henüz Mutlu Patin"
              subtitle="yok"
              buttonText="Hemen Oluştur"
              onPress={() => console.log('Oluştur')}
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
      </ScrollView>

      {/* Modal */}
      <Modal visible={nicknameModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Kullanıcı adını gir</Text>
            <TextInput
              style={styles.input}
              placeholder="Nickname"
              value={nickname}
              onChangeText={setNickname}
            />
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Kaydet</Text>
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
