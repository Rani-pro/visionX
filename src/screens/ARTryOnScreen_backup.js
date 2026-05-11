import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
  Image,
  Dimensions,
} from 'react-native';
import { Camera, useCameraDevice, useCameraPermission, useFrameProcessor } from 'react-native-vision-camera';
import { runOnJS } from 'react-native-reanimated';
import { generateGlassesSuggestions } from '../services/geminiService';
import { placeholderFrame } from '../assets/glasses';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const ARTryOnScreen = ({ route, navigation }) => {
  const { product } = route?.params || {};
  const camera = useRef(null);
  const device = useCameraDevice('front');
  const { hasPermission, requestPermission } = useCameraPermission();
  
  const [isARActive, setIsARActive] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [glassesFrames, setGlassesFrames] = useState([]);
  const [loadingFrames, setLoadingFrames] = useState(false);
  const [selectedFrame, setSelectedFrame] = useState(null);
  const [faceDetected, setFaceDetected] = useState(false);
  const [facePosition, setFacePosition] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [isProcessingFrame, setIsProcessingFrame] = useState(false);

  // Use default product if not provided
  const defaultProduct = {
    name: 'Classic Aviator',
    brand: 'VisionX',
    price: 149.99,
    image: 'https://placehold.co/200x80/6C63FF/FFFFFF/png?text=Glasses',
  };

  const currentProduct = product || defaultProduct;

  // Fetch glasses frame suggestions from Gemini API
  useEffect(() => {
    fetchGlassesFrames();
  }, []);

  const fetchGlassesFrames = async () => {
    setLoadingFrames(true);
    try {
      console.log('[ARTryOn] 🔄 Fetching glasses frames...');
      const frames = await generateGlassesSuggestions();
      console.log('[ARTryOn] ✅ Received frames:', frames.length);

      setGlassesFrames(frames);
      if (frames.length > 0) {
        setSelectedFrame(frames[0]);
        console.log('[ARTryOn] ✅ Selected default frame:', frames[0].name);
      }
    } catch (error) {
      console.error('[ARTryOn] ❌ Error fetching glasses frames:', error);
    } finally {
      setLoadingFrames(false);
    }
  };

  // Simple face detection using frame analysis
  const detectFaceInFrame = useCallback((x, y, width, height) => {
    'worklet';
    runOnJS(setFaceDetected)(true);
    runOnJS(setFacePosition)({ x, y, width, height });
  }, []);

  const onFaceDetectionFailed = useCallback(() => {
    'worklet';
    runOnJS(setFaceDetected)(false);
  }, []);

  // Frame processor for face detection simulation
  const frameProcessor = useFrameProcessor((frame) => {
    'worklet';
    
    // Simple face detection simulation based on frame center
    // In production, use vision-camera-face-detector plugin
    const frameWidth = frame.width;
    const frameHeight = frame.height;
    
    // Simulate face detection in center area
    const faceX = frameWidth * 0.25;
    const faceY = frameHeight * 0.2;
    const faceWidth = frameWidth * 0.5;
    const faceHeight = frameHeight * 0.4;
    
    // Call face detection callback
    detectFaceInFrame(faceX, faceY, faceWidth, faceHeight);
  }, [detectFaceInFrame]);

  const startAR = async () => {
    if (!hasPermission) {
      const granted = await requestPermission();
      if (!granted) {
        Alert.alert('Permission Denied', 'Camera permission is required for AR Try-On');
        return;
      }
    }
    setIsARActive(true);
    setIsCameraReady(false);
    setFaceDetected(false);
  };

  const stopAR = () => {
    setIsARActive(false);
    setIsCameraReady(false);
    setFaceDetected(false);
  };

  const capturePhoto = async () => {
    try {
      if (!camera.current) {
        Alert.alert('Error', 'Camera is not ready. Please try again.');
        return;
      }

      if (!isCameraReady) {
        Alert.alert('Error', 'Camera is still initializing. Please wait a moment.');
        return;
      }

      if (!faceDetected) {
        Alert.alert('No Face Detected', 'Please position your face in the frame.');
        return;
      }

      const photo = await camera.current.takePhoto({
        flash: 'off',
        enableShutterSound: false,
      });

      if (photo && photo.path) {
        Alert.alert('Photo Captured', 'Your AR try-on photo has been saved!');
      } else {
        Alert.alert('Error', 'Photo was not captured properly.');
      }
    } catch (error) {
      console.error('Photo capture error:', error);
      Alert.alert('Error', 'Failed to capture photo: ' + (error?.message || String(error)));
    }
  };

  const addToCart = () => {
    Alert.alert(
      'Added to Cart',
      `${currentProduct.name} has been added to your cart!`,
      [
        { text: 'Continue Shopping', onPress: () => navigation.goBack() },
        { text: 'View Cart', onPress: () => navigation.navigate('Cart', { product: currentProduct }) },
      ]
    );
  };

  const switchFrame = (frame) => {
    console.log('[ARTryOn] 👆 Frame selected:', frame.name);
    setSelectedFrame(frame);
  };

  if (!hasPermission) {
    return (
      <View style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>📸</Text>
          <Text style={styles.permissionTitle}>Camera Permission Required</Text>
          <Text style={styles.permissionSubtitle}>
            AR Try-On needs camera access to show you how glasses look on you
          </Text>
          <TouchableOpacity
            style={styles.permissionButton}
            onPress={requestPermission}>
            <Text style={styles.permissionButtonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (!device) {
    return (
      <View style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>❌</Text>
          <Text style={styles.permissionTitle}>No Camera Found</Text>
          <Text style={styles.permissionSubtitle}>
            Unable to access camera device. Please check your device settings.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.arContainer}>
        {!isARActive ? (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>📸</Text>
            <Text style={styles.placeholderSubtext}>Tap Start AR to try on</Text>
          </View>
        ) : (
          <View style={styles.arView}>
            {device && (
              <Camera
                ref={camera}
                style={StyleSheet.absoluteFill}
                device={device}
                isActive={isARActive}
                photo={true}
                frameProcessor={frameProcessor}
                onInitialized={() => {
                  console.log('Camera initialized');
                  setIsCameraReady(true);
                }}
                onError={(error) => {
                  console.error('Camera error:', error);
                  Alert.alert('Camera Error', 'Failed to initialize camera: ' + error.message);
                }}
              />
            )}
            
            {/* Face detection overlay */}
            {isCameraReady && !faceDetected && (
              <View style={styles.noFaceOverlay}>
                <View style={styles.noFaceBox}>
                  <Text style={styles.noFaceText}>👤</Text>
                  <Text style={styles.noFaceSubtext}>Position your face in the frame</Text>
                </View>
              </View>
            )}

            {/* Glasses overlay - only show when face is detected */}
            {isCameraReady && faceDetected && selectedFrame && (
              <View style={styles.glassesOverlay}>
                <View style={styles.glassesFrame}>
                  <Image
                    source={{ uri: selectedFrame?.imageUrl || placeholderFrame }}
                    style={styles.glassesImage}
                    resizeMode="contain"
                    onError={(error) => {
                      console.log('[ARTryOn] ❌ Overlay image load error:', error.nativeEvent?.error);
                    }}
                    onLoad={() => {
                      console.log('[ARTryOn] ✅ Overlay image loaded successfully');
                    }}
                  />
                </View>
                {selectedFrame && (
                  <View style={styles.frameInfo}>
                    <Text style={styles.frameInfoText}>{selectedFrame.name}</Text>
                    <Text style={styles.frameInfoSubtext}>{selectedFrame.style}</Text>
                  </View>
                )}
              </View>
            )}

            {/* Tracking indicator */}
            <View style={[
              styles.trackingIndicator,
              faceDetected ? styles.trackingActive : styles.trackingInactive
            ]}>
              <Text style={styles.trackingText}>
                {!isCameraReady ? '⏳ Initializing...' : faceDetected ? '✓ Face Tracked' : '⚠️ No Face Detected'}
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Glasses Frame Suggestions */}
      {isARActive && (
        <View style={styles.suggestionsContainer}>
          <Text style={styles.suggestionsTitle}>🕶️ AI Suggested Frames</Text>
          {loadingFrames ? (
            <ActivityIndicator size="small" color="#6C63FF" style={styles.loader} />
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.framesList}>
              {glassesFrames.map((frame, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.frameCard,
                    selectedFrame?.name === frame.name && styles.frameCardSelected
                  ]}
                  onPress={() => switchFrame(frame)}
                >
                  <View style={styles.framePreview}>
                    <Image
                      source={{ uri: frame.imageUrl || placeholderFrame }}
                      style={styles.framePreviewImage}
                      resizeMode="contain"
                      onError={(error) => {
                        console.log('[ARTryOn] ❌ Preview image error:', frame.name);
                      }}
                    />
                  </View>
                  <Text style={styles.frameName}>{frame.name}</Text>
                  <Text style={styles.frameStyle}>{frame.style}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>
      )}

      <View style={styles.productInfo}>
        <Text style={styles.productName}>
          {selectedFrame ? selectedFrame.name : currentProduct.name}
        </Text>
        <Text style={styles.productBrand}>
          {selectedFrame ? selectedFrame.description : currentProduct.brand}
        </Text>
        <Text style={styles.productPrice}>${currentProduct.price}</Text>
      </View>

      <View style={styles.controls}>
        {!isARActive ? (
          <TouchableOpacity style={styles.startButton} onPress={startAR}>
            <Text style={styles.startButtonText}>Start AR Try-On</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.arControls}>
            <TouchableOpacity
              style={[styles.captureButton, (!isCameraReady || !faceDetected) && styles.disabledButton]}
              onPress={capturePhoto}
              disabled={!isCameraReady || !faceDetected}
            >
              <Text style={styles.captureButtonText}>
                {!isCameraReady ? '⏳ Loading...' : !faceDetected ? '⚠️ No Face' : '📷 Capture'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.stopButton}
              onPress={stopAR}
            >
              <Text style={styles.stopButtonText}>Stop AR</Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity style={styles.addButton} onPress={addToCart}>
          <Text style={styles.addButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>💡 AR Features:</Text>
        <Text style={styles.infoText}>• Real-time face tracking</Text>
        <Text style={styles.infoText}>• AI-powered frame suggestions</Text>
        <Text style={styles.infoText}>• Try multiple styles instantly</Text>
        <Text style={styles.infoText}>• Capture and share photos</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#F8F9FA',
  },
  permissionText: {
    fontSize: 80,
    marginBottom: 20,
  },
  permissionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  permissionSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  permissionButton: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  permissionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  arContainer: {
    height: 400,
    backgroundColor: '#000000',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E8E6FF',
  },
  placeholderText: {
    fontSize: 64,
    marginBottom: 16,
  },
  placeholderSubtext: {
    fontSize: 18,
    color: '#6C63FF',
    fontWeight: '600',
  },
  arView: {
    flex: 1,
    position: 'relative',
  },
  noFaceOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  noFaceBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  noFaceText: {
    fontSize: 48,
    marginBottom: 8,
  },
  noFaceSubtext: {
    fontSize: 16,
    color: '#2D3748',
    fontWeight: '600',
    textAlign: 'center',
  },
  glassesOverlay: {
    position: 'absolute',
    top: '30%',
    left: '20%',
    right: '20%',
    alignItems: 'center',
  },
  glassesFrame: {
    backgroundColor: 'rgba(108, 99, 255, 0.1)',
    borderRadius: 50,
    padding: 10,
  },
  glassesImage: {
    width: 200,
    height: 80,
    resizeMode: 'contain',
  },
  framePreviewImage: {
    width: 60,
    height: 30,
    resizeMode: 'contain',
  },
  frameInfo: {
    marginTop: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  frameInfoText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  frameInfoSubtext: {
    color: '#E8E6FF',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 2,
  },
  suggestionsContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  suggestionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 8,
  },
  framesList: {
    flexDirection: 'row',
  },
  frameCard: {
    backgroundColor: '#F7FAFC',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    alignItems: 'center',
    minWidth: 100,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  frameCardSelected: {
    backgroundColor: '#E8E6FF',
    borderColor: '#6C63FF',
  },
  framePreview: {
    width: 60,
    height: 60,
    backgroundColor: '#E2E8F0',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  frameName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2D3748',
    textAlign: 'center',
    marginBottom: 4,
  },
  frameStyle: {
    fontSize: 10,
    color: '#718096',
    textAlign: 'center',
  },
  loader: {
    marginVertical: 20,
  },
  trackingIndicator: {
    position: 'absolute',
    top: 20,
    right: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  trackingActive: {
    backgroundColor: '#48BB78',
  },
  trackingInactive: {
    backgroundColor: '#FC8181',
  },
  trackingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  productInfo: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 4,
  },
  productBrand: {
    fontSize: 16,
    color: '#718096',
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  controls: {
    padding: 16,
  },
  startButton: {
    backgroundColor: '#6C63FF',
    padding: 18,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  arControls: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  captureButton: {
    flex: 1,
    backgroundColor: '#48BB78',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#A0AEC0',
    opacity: 0.6,
  },
  captureButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  stopButton: {
    flex: 1,
    backgroundColor: '#FC8181',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  stopButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#48BB78',
    padding: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: '#E8E6FF',
    padding: 16,
    margin: 16,
    borderRadius: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#4A5568',
    marginBottom: 4,
  },
});

export default ARTryOnScreen;
