// app/tabs/index.tsx
import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, SafeAreaView, Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window'); // Device ki width aur height lenay ke liye
import { useRouter } from 'expo-router';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types'; // Adjust path if needed

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function OnboardingScreen() { // Function ka naam change kiya
    const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentArea}>
        {/* Images ka area */}
        <View style={styles.imageCluster}>
          {/* Yahan images add karein gay */}
          <Image source={require('../assets/food1.jpeg')} style={[styles.circleImage, styles.img1]} />
          <Image source={require('../assets/food2.jpeg')} style={[styles.circleImage, styles.img2]} />
          <Image source={require('../assets/food3.jpeg')} style={[styles.circleImage, styles.img3]} />
          <Image source={require('../assets/food4.jpeg')} style={[styles.circleImage, styles.img4]} />
          {/* Yeh center wali bari image hogi */}
          <Image source={require('../assets/food5.jpeg')} style={[styles.largeCircleImage, { zIndex: 1 }]} />
          <Image source={require('../assets/food6.jpeg')} style={[styles.circleImage, styles.img6]} />
          <Image source={require('../assets/food7.jpeg')} style={[styles.circleImage, styles.img7]} />
        </View>

        {/* Text ka area */}
        <View style={styles.textArea}>
          <Text style={styles.title}>Start Cooking</Text>
          <Text style={styles.subtitle}>Let's join our community to cook better food!</Text>
        </View>

       <View style={styles.buttonArea}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.replace('/(tabs)')} // <--- YAHAN CHANGE KAREIN!
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F0', // White background
    paddingTop: Platform.OS === 'android' ? 30 : 0, // Android mein status bar space ke liye
  },
  contentArea: {
    flex: 1,
    justifyContent: 'space-between', // Elements ko space out karne ke liye
    alignItems: 'center',
    paddingBottom: 40, // Button ke neeche thodi space
  },
  imageCluster: {
    // Top mein images ke liye space
    width: width, // Screen ki poori width
    height: height * 0.55, // Screen height ka 55%
    justifyContent: 'center',
    alignItems: 'center',
    // Background images ki positioning yahan hogi
  },
  textArea: {
    alignItems: 'center',
    paddingHorizontal: 30, // Side se padding
    marginBottom: 30, // Button se pehle space
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333', // Dark grey/black
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#FFF0EB', // Light grey
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonArea: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#FF6B6B', // Green color
    paddingVertical: 18,
    paddingHorizontal: 80, // Button ki width control karne ke liye
    borderRadius: 30, // Rounded corners
    width: '80%', // Button width
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000', // Shadow ke liye
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5, // Android shadow
  },
  buttonText: {
    color: '#FFF5F0', // White text
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Images ke liye styles neeche add karein gay
  circleImage: {
    width: 100, // Small images ka size
    height: 100,
    borderRadius: 50, // Gol bananay ke liye
    borderWidth: 5, // White border
    borderColor: '#fff',
    overflow: 'hidden', // Make sure content doesn't spill out
    // Shadow for images
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
    position: 'absolute', // Positioning ke liye
  },
  largeCircleImage: {
    width: 200, // Center image ka size
    height: 200,
    borderRadius: 100,
    borderWidth: 8, // Thodi moti border
    borderColor: '#fff',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
    position: 'absolute',
  },
  // Specific positioning for each image (values might need slight adjustment based on your images)
  img1: { top: '5%', left: '10%' },
  img2: { top: '0%', right: '15%' },
  img3: { bottom: '20%', left: '0%' },
  img4: { bottom: '10%', right: '5%' },
  // img5 is the large central image, positioned by parent justifyContent/alignItems unless overridden
  img6: { top: '30%', right: '5%' },
  img7: { bottom: '5%', left: '40%' },
});