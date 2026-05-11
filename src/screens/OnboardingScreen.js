import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

const OnboardingScreen = ({ navigation }) => {
  const [selfie, setSelfie] = useState(null);
  const [video, setVideo] = useState(null);

  const takeSelfie = () => {
    launchCamera(
      {
        mediaType: 'photo',
        cameraType: 'front',
        quality: 0.8,
      },
      (response) => {
        if (response.assets && response.assets[0]) {
          setSelfie(response.assets[0].uri);
        }
      }
    );
  };

  const recordVideo = () => {
    launchCamera(
      {
        mediaType: 'video',
        cameraType: 'front',
        videoQuality: 'medium',
        durationLimit: 10,
      },
      (response) => {
        if (response.assets && response.assets[0]) {
          setVideo(response.assets[0].uri);
        }
      }
    );
  };

  const uploadPhoto = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.8,
      },
      (response) => {
        if (response.assets && response.assets[0]) {
          setSelfie(response.assets[0].uri);
        }
      }
    );
  };

  const continueToQuiz = () => {
    if (!selfie) {
      Alert.alert('Required', 'Please capture or upload a selfie to continue');
      return;
    }
    
    // Mock AI analysis
    const mockAnalysis = {
      faceShape: 'Oval',
      skinTone: 'Warm',
      eyeColor: 'Brown',
    };
    
    navigation.navigate('StyleQuiz', { analysis: mockAnalysis, selfie });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to VisionX</Text>
        <Text style={styles.subtitle}>Let's find your perfect eyewear</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📸 Capture Your Face</Text>
        
        <TouchableOpacity style={styles.button} onPress={takeSelfie}>
          <Text style={styles.buttonText}>Take Selfie</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={recordVideo}>
          <Text style={styles.buttonText}>Record Video (Face Rotation)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonSecondary} onPress={uploadPhoto}>
          <Text style={styles.buttonSecondaryText}>Upload Existing Photo</Text>
        </TouchableOpacity>

        {selfie && (
          <View style={styles.preview}>
            <Image 
              source={{ uri: selfie }} 
              style={styles.previewImage}
              onError={(error) => {
                console.log('Onboarding selfie image error:', error.nativeEvent.error);
                console.log('Failed URL:', selfie);
              }}
            />
            <Text style={styles.previewText}>✓ Selfie captured</Text>
          </View>
        )}

        {video && (
          <View style={styles.preview}>
            <Text style={styles.previewText}>✓ Video recorded</Text>
          </View>
        )}
      </View>

      <View style={styles.aiSection}>
        <Text style={styles.aiTitle}>🧠 AI Analysis</Text>
        <Text style={styles.aiText}>
          Our AI will analyze your face shape, skin tone, and features to recommend the perfect eyewear for you.
        </Text>
      </View>

      <TouchableOpacity 
        style={[styles.continueButton, !selfie && styles.continueButtonDisabled]} 
        onPress={continueToQuiz}
        disabled={!selfie}
      >
        <Text style={styles.continueButtonText}>Continue to Style Quiz →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 24,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 24,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E8E6FF',
  },
  section: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
    color: '#2D3748',
  },
  button: {
    backgroundColor: '#6C63FF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonSecondary: {
    backgroundColor: '#E8E6FF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonSecondaryText: {
    color: '#6C63FF',
    fontSize: 16,
    fontWeight: '600',
  },
  preview: {
    marginTop: 16,
    alignItems: 'center',
  },
  previewImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 8,
  },
  previewText: {
    fontSize: 16,
    color: '#48BB78',
    fontWeight: '600',
  },
  aiSection: {
    padding: 20,
    backgroundColor: '#E8E6FF',
    margin: 16,
    borderRadius: 12,
  },
  aiTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#2D3748',
  },
  aiText: {
    fontSize: 14,
    color: '#4A5568',
    lineHeight: 20,
  },
  continueButton: {
    backgroundColor: '#48BB78',
    padding: 18,
    margin: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#CBD5E0',
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default OnboardingScreen;
