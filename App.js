import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TextInput, 
  Button, 
  ScrollView, 
  StyleSheet, 
  Alert 
} from 'react-native';

export default function ProfilStatique() {

  // État pour le nom et le message
  const [nom, setNom] = useState("Othmane");
  const [message, setMessage] = useState("Bienvenue sur mon profil 👋");

  // Fonction déclenchée lors du clic sur le bouton
  const afficherAlerte = () => {
    Alert.alert("Bonjour !", "Vous avez appuyé sur le bouton 🚀");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Image de profil */}
      <Image
        source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
        style={styles.avatar}
      />

      {/* Titre */}
      <Text style={styles.title}>Profil utilisateur</Text>

      {/* Nom */}
      <Text style={styles.label}>Nom :</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez votre nom"
        value={nom}
        onChangeText={setNom}
        editable={true}
      />

      {/* Message */}
      <Text style={styles.label}>Message :</Text>
      <TextInput
        style={styles.input}
        placeholder="Entrez votre message"
        value={message}
        onChangeText={setMessage}
        editable={true}
      />

      {/* Affichage du message */}
      <Text style={styles.message}>{message}</Text>

      {/* Bouton actif */}
      <Button 
        title="Afficher une alerte" 
        onPress={afficherAlerte}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#4A90E2',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 25,
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
    color: '#555',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  message: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 20,
    textAlign: 'center',
  },
});
