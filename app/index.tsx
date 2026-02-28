import { Text, View, StyleSheet, Image, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router'; 
import { useState } from 'react';

export default function Page() {
  
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter(); 

  const handleOrder = () => {
    router.push('/order'); 
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image 
        source={require('../assets/images/Logo.jpg')}
        style={styles.logo}
      />

      <Text style={styles.text}>Yummy Food in Philippines.</Text>

      <Text style={styles.description}>
        This is where we explore the iconic filipino food that is really delicious in your mouth.
      </Text>

    
      <TouchableOpacity style={styles.button} onPress={handleOrder}>
        <Text style={styles.buttonText}>Food Lists</Text>
      </TouchableOpacity>
    
      <TouchableOpacity style={styles.button} onPress={() => setModalVisible(true)}>
        <Text style={styles.buttonText}>Open Modal</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="none">
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 20, marginBottom: 20 }}>This is my modal ser :p.</Text>
          <TouchableOpacity style={styles.button} onPress={() => setModalVisible(false)}>
            <Text style={styles.buttonText}>Close Modal</Text>
          </TouchableOpacity>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  logo: { width: 200, height: 200, marginBottom: 20 },
  text: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  description: { textAlign: 'center', marginHorizontal: 20, fontSize: 18, lineHeight: 26 },
  button: { 
    backgroundColor: '#E64A19', 
    paddingVertical: 15, 
    paddingHorizontal: 40,  
    marginTop: 30 
  },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});