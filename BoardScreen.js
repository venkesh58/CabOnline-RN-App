import React from 'react';
import { StyleSheet, View, Text, TextInput, SafeAreaView, TouchableOpacity, Image, useWindowDimensions } from 'react-native';

const BoardScreen = ({ route, navigation }) => {
  const receivedText = route?.params?.textValue || '';

  // Get screen dimensions dynamically to detect orientation
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const handleReset = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetButtonText}>X</Text>
        </TouchableOpacity>

        {/* Apply conditional landscape styles to the header */}
        <View style={[styles.header, isLandscape && styles.headerLandscape]}>
          <Image
            style={[styles.logoImage, isLandscape && styles.logoImageLandscape]}
            source={require('./assets/cabonline_logo_9.png')}
          />
          <Text style={[styles.welcomeText, isLandscape && styles.welcomeTextLandscape]}>VÄLKOMMEN</Text>

          <View style={styles.staticInfoRow}>
            <View style={styles.staticBox}>
              <Text style={styles.staticTextSmall}>TOPCAB</Text>
            </View>
            <View style={styles.staticBox}>
              <Text style={styles.staticTextBig}>TAXIKURIR</Text>
            </View>
            <View style={styles.staticBox}>
              <Text style={styles.staticTextSmall}>SVERIGE TAXI</Text>
            </View>
          </View>
        </View>

        {/* Apply conditional landscape styles to the text input box */}
        <TextInput
          style={[styles.singleInputLine, isLandscape && styles.singleInputLineLandscape]}
          value={receivedText}
          editable={false}
          multiline={true}
          adjustsFontSizeToFit={true}
          numberOfLines={4}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingHorizontal: 15,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  resetButton: {
    position: 'absolute',
    bottom: 15,
    right: 15,
    width: 40,
    height: 40,
    backgroundColor: '#333',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  resetButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  // --- PORTRAIT STYLES ---
  header: {
    width: '100%',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  logoImage: {
    width: 380,
    height: 77,
    resizeMode: 'contain',
    marginBottom: 15,
  },
  welcomeText: {
    color: 'white',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 15,
  },
  singleInputLine: {
    flexGrow: 1,
    width: '100%',
    backgroundColor: 'white',
    color: 'black',
    fontSize: 80,
    fontWeight: '900',
    textAlign: 'center',
    textAlignVertical: 'center',
    padding: 20,
    borderRadius: 0,
    marginBottom: 10,
  },

  // --- 💡 NEW LANDSCAPE STYLES ---
  headerLandscape: {
    marginTop: 10,
    marginBottom: 10,
  },
  logoImageLandscape: {
    height: 50, // Make the logo shorter in landscape
    marginBottom: 5,
  },
  welcomeTextLandscape: {
    fontSize: 18, // Use smaller text in landscape
    marginBottom: 10,
  },
  singleInputLineLandscape: {
    fontSize: 60, // Use a smaller font for the shorter screen
    padding: 10,
    marginBottom: 0,
  },
  
  // --- Unchanged Styles ---
  staticInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 5,
    alignItems: 'flex-end',
  },
  staticBox: {
    flex: 1,
    alignItems: 'center',
    padding: 5,
  },
  staticTextSmall: {
    color: 'white',
    fontSize: 10,
    fontWeight: '300',
  },
  staticTextBig: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default BoardScreen;

