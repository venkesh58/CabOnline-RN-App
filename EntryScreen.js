import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
  Image,
  KeyboardAvoidingView, // 1. Import KeyboardAvoidingView
  Platform, // 2. Import Platform to detect OS
} from 'react-native';

const EntryScreen = ({ navigation }) => {
  const [inputText, setInputText] = useState('');

  const handleOKPress = () => {
    const formattedText = inputText.trim().replace(/\s/g, '\n');
    navigation.navigate('Board', { textValue: formattedText });
  };

  return (
    // 3. Wrap your screen content in KeyboardAvoidingView
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Image
        style={styles.logoImage}
        source={require('./assets/cabonline_logo_9.png')}
      />
      <Text style={styles.title}>Ange text till skylten:</Text>
      <TextInput
        style={styles.input}
        placeholder="Skriv här..."
        onChangeText={setInputText}
        value={inputText}
        autoCapitalize="characters"
      />
      <TouchableOpacity
        style={[
          styles.customButton,
          inputText.length === 0 && styles.customButtonDisabled,
        ]}
        onPress={handleOKPress}
        disabled={inputText.length === 0}
      >
        <Text style={styles.buttonText}>OK (GÅ TILL SKYLT)</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // 💡 CHANGED: This will spread the content out vertically on taller screens
    justifyContent: 'space-around', 
    alignItems: 'center',
    padding: 20,
  },
  logoImage: {
    width: 280,
    height: 60,
    resizeMode: 'contain',
    marginBottom: 30,
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 20,
    paddingHorizontal: 10,
    fontSize: 18,
  },
  customButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',
    marginTop: 20,
  },
  customButtonDisabled: {
    backgroundColor: '#999999',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default EntryScreen;

