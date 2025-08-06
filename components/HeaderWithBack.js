import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HeaderWithBack() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3498DB" />

      <View style={styles.titleWrapper}>
        {/* Geri ok tuşu */}
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" style={styles.icon} />
        </TouchableOpacity>

        {/* Ortadaki başlık */}
        <Text style={styles.title}>CanaCanOl</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#3498DB',
    paddingTop: StatusBar.currentHeight || 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 6,
    height: 100, // 🔥 Aynı yükseklik
  },
  titleWrapper: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 7,
  },
  icon: {
    fontSize: 24,
    marginRight: 10,
    color: '#fff',
  },
  title: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
});
