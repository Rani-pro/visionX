import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

const FaceAnalysisScreen = ({ route, navigation }) => {
  const quizData = route.params?.quizData || {};
  const [imageUri, setImageUri] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'This app needs camera access to take photos',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const handleImagePicker = async () => {
    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        {
          text: '📸 Take Photo',
          onPress: async () => {
            const hasPermission = await requestCameraPermission();
            if (!hasPermission) {
              Alert.alert(
                'Permission Denied',
                'Camera permission is required to take photos. Please enable it in Settings.'
              );
              return;
            }

            launchCamera(
              { 
                mediaType: 'photo', 
                quality: 0.8,
                cameraType: 'front',
                saveToPhotos: false,
                includeBase64: false,
              }, 
              response => {
                if (response.didCancel) {
                  console.log('User cancelled camera');
                } else if (response.errorCode) {
                  Alert.alert(
                    'Camera Error', 
                    response.errorMessage || 'Failed to open camera. Please check camera permissions in Settings.'
                  );
                } else if (response.assets && response.assets[0]) {
                  setImageUri(response.assets[0].uri);
                  setResult(null);
                }
              }
            );
          },
        },
        {
          text: '🖼️ Choose from Gallery',
          onPress: () => {
            launchImageLibrary(
              { 
                mediaType: 'photo', 
                quality: 0.8,
                selectionLimit: 1,
                includeBase64: false,
              }, 
              response => {
                if (response.didCancel) {
                  console.log('User cancelled image picker');
                } else if (response.errorCode) {
                  Alert.alert(
                    'Gallery Error', 
                    response.errorMessage || 'Failed to open gallery. Please check photo library permissions in Settings.'
                  );
                } else if (response.assets && response.assets[0]) {
                  setImageUri(response.assets[0].uri);
                  setResult(null);
                }
              }
            );
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ],
    );
  };

  const analyzeFace = () => {
    if (!imageUri) {
      Alert.alert('Error', 'Please select an image first');
      return;
    }

    setAnalyzing(true);
    setTimeout(() => {
      const analysisResult = {
        faceShape: 'Oval',
        skinTone: 'Warm',
        eyeColor: 'Brown',
        recommendations: [
          'Round frames suit your face shape',
          'Try warm-toned frames',
          'Medium to large frame sizes recommended',
        ],
      };
      setResult(analysisResult);
      setAnalyzing(false);
    }, 2000);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Face Analysis</Text>
        <Text style={styles.subtitle}>AI-Powered Face Shape Detection</Text>
      </View>

      <View style={styles.content}>
        {imageUri ? (
          <View style={styles.imageContainer}>
            <Image 
              source={{ uri: imageUri }} 
              style={styles.image}
              onError={(error) => {
                console.log('Face analysis image error:', error.nativeEvent.error);
                console.log('Failed URL:', imageUri);
              }}
            />
            <TouchableOpacity
              style={styles.changeButton}
              onPress={handleImagePicker}>
              <Text style={styles.changeButtonText}>Change Photo</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.uploadBox}
            onPress={handleImagePicker}>
            <Text style={styles.uploadIcon}>📸</Text>
            <Text style={styles.uploadText}>Tap to Capture or Upload Photo</Text>
            <Text style={styles.uploadSubtext}>Camera or Gallery</Text>
          </TouchableOpacity>
        )}

        {imageUri && !result && (
          <TouchableOpacity
            style={[styles.analyzeButton, analyzing && styles.analyzeButtonDisabled]}
            onPress={analyzeFace}
            disabled={analyzing}>
            {analyzing ? (
              <View style={styles.analyzingContainer}>
                <ActivityIndicator color="#FFFFFF" size="small" />
                <Text style={styles.analyzeButtonText}>  Analyzing...</Text>
              </View>
            ) : (
              <Text style={styles.analyzeButtonText}>Analyze Face</Text>
            )}
          </TouchableOpacity>
        )}

        {result && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>✨ Analysis Results</Text>
            
            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>Face Shape</Text>
              <Text style={styles.resultValue}>{result.faceShape}</Text>
            </View>

            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>Skin Tone</Text>
              <Text style={styles.resultValue}>{result.skinTone}</Text>
            </View>

            <View style={styles.recommendationsCard}>
              <Text style={styles.recommendationsTitle}>💡 Recommendations</Text>
              {result.recommendations.map((rec, index) => (
                <Text key={index} style={styles.recommendationItem}>
                  • {rec}
                </Text>
              ))}
            </View>

            <TouchableOpacity
              style={styles.nextButton}
              onPress={() => {
                const profile = {
                  ...quizData,
                  faceShape: result.faceShape,
                  skinTone: result.skinTone,
                  eyeColor: result.eyeColor,
                  selfie: imageUri,
                };
                navigation.navigate('DNAResult', { profile });
              }}>
              <Text style={styles.nextButtonText}>View DNA Results →</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#6C63FF',
    padding: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 25,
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
  },
  subtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 5,
  },
  content: {
    padding: 20,
  },
  uploadBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 50,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#6C63FF',
    borderStyle: 'dashed',
  },
  uploadIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  uploadText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  uploadSubtext: {
    fontSize: 14,
    color: '#666',
  },
  imageContainer: {
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 20,
    marginBottom: 15,
  },
  changeButton: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  changeButtonText: {
    color: '#6C63FF',
    fontWeight: '600',
  },
  analyzeButton: {
    backgroundColor: '#6C63FF',
    borderRadius: 15,
    padding: 18,
    alignItems: 'center',
    marginTop: 20,
  },
  analyzeButtonDisabled: {
    opacity: 0.7,
  },
  analyzingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  analyzeButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 20,
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  resultValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  recommendationsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recommendationsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  recommendationItem: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  nextButton: {
    backgroundColor: '#6C63FF',
    borderRadius: 15,
    padding: 18,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FaceAnalysisScreen;
