import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  StatusBar
} from 'react-native';
import axios from 'axios';

const API_URL = 'https://dog.ceo/api/breeds/image/random';

export default function App() {
  const [imageUrl, setImageUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchDogImage = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await axios.get(API_URL);
      if (response.data && response.data.status === 'success') {
        setImageUrl(response.data.message);
      } else {
        setError('Não foi possível carregar uma imagem. Tente novamente.');
      }
    } catch (err) {
      console.error("Erro ao buscar imagem:", err);
      setError('Ocorreu um erro de rede. Verifique sua conexão.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDogImage();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f0e68c" />

      <View style={styles.header}>
        <Text style={styles.title}>🐶 DogsFinder</Text>
        <Text style={styles.subtitle}>Encontre um amigo para alegrar seu dia!</Text>
      </View>

      <View style={styles.imageContainer}>
        {isLoading ? (
          <ActivityIndicator size="large" color="#8b4513" />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          imageUrl && (
            <Image
              source={{ uri: imageUrl }}
              style={styles.image}
              resizeMode="cover"
            />
          )
        )}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={fetchDogImage}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          {isLoading ? 'Buscando...' : 'Encontrar Cachorro!'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffaf0',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#8b4513',
  },
  subtitle: {
    fontSize: 16,
    color: '#a0522d',
    marginTop: 8,
  },
  imageContainer: {
    width: 320,
    height: 320,
    borderRadius: 20,
    backgroundColor: '#f0e68c',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  errorText: {
    color: '#d32f2f',
    fontSize: 16,
    textAlign: 'center',
    padding: 20,
  },
  button: {
    backgroundColor: '#8b4513',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
