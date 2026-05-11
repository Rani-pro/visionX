import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';

const ARTryOnScreen = ({ route, navigation }) => {
  const { product, profile } = route?.params || {};
  const camera = useRef(null);
  const device = useCameraDevice('front');
  const { hasPermission, requestPermission } = useCameraPermission();
  const [isARActive, setIsARActive] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [isCameraReady, setIsCameraReady] = useState(false);

  // Use default product if not provided
  const defaultProduct = {
    name: 'Classic Aviator',
    brand: 'VisionX',
    price: 149.99,
    image: 'https://via.placeholder.com/200x80/6C63FF/FFFFFF?text=Glasses',
  };

  const currentProduct = product || defaultProduct;

  const startAR = () => {
    if (!hasPermission) {
      requestPermission();
      return;
    }
    setIsARActive(true);
    setIsCameraReady(false);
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

      // Check if takePhoto method exists
      if (typeof camera.current.takePhoto !== 'function') {
        Alert.alert('Error', 'Camera takePhoto method is not available. Please restart the AR session.');
        return;
      }

      const photo = await camera.current.takePhoto({
        flash: 'off',
        enableShutterSound: false,
      });
      
      if (photo && photo.path) {
        setCapturedPhoto(photo);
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
        <Text style={styles.errorText}>No camera device found</Text>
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
                isActive={true}
                photo={true}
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
            <View style={styles.glassesOverlay}>
              <Image source={{ uri: currentProduct.image }} style={styles.glassesImage} />
            </View>
            <View style={styles.trackingIndicator}>
              <Text style={styles.trackingText}>
                {isCameraReady ? '✓ Face Tracked' : '⏳ Initializing...'}
              </Text>
            </View>
          </View>
        )}
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.productName}>{currentProduct.name}</Text>
        <Text style={styles.productBrand}>{currentProduct.brand}</Text>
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
              style={[styles.captureButton, !isCameraReady && styles.disabledButton]} 
              onPress={capturePhoto}
              disabled={!isCameraReady}
            >
              <Text style={styles.captureButtonText}>
                {isCameraReady ? '📷 Capture' : '⏳ Loading...'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.stopButton}
              onPress={() => {
                setIsARActive(false);
                setIsCameraReady(false);
              }}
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
        <Text style={styles.infoText}>• Accurate frame alignment</Text>
        <Text style={styles.infoText}>• Multiple angle views</Text>
        <Text style={styles.infoText}>• Capture and share photos</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  backButtonTop: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  backButtonTopText: {
    color: '#6C63FF',
    fontSize: 16,
    fontWeight: '600',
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
  errorText: {
    color: '#E53E3E',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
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
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 64,
    marginBottom: 16,
  },
  placeholderSubtext: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  arView: {
    flex: 1,
    position: 'relative',
  },
  glassesOverlay: {
    position: 'absolute',
    top: '30%',
    left: '20%',
    right: '20%',
    alignItems: 'center',
  },
  glassesImage: {
    width: 200,
    height: 80,
    resizeMode: 'contain',
  },
  trackingIndicator: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#48BB78',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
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
