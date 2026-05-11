import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, Text } from 'react-native';

const FaceDetectionOverlay = ({ faces, selectedFrame, cameraWidth, cameraHeight }) => {
  const [faceDetected, setFaceDetected] = useState(false);

  useEffect(() => {
    setFaceDetected(faces && faces.length > 0);
  }, [faces]);

  if (!faceDetected || !faces || faces.length === 0) {
    return (
      <View style={styles.noFaceContainer}>
        <Text style={styles.noFaceText}>👤 Position your face in the frame</Text>
      </View>
    );
  }

  const face = faces[0];
  
  // Calculate glasses position based on face landmarks
  const glassesWidth = face.bounds.width * 0.9;
  const glassesHeight = glassesWidth * 0.4;
  
  // Position glasses at eye level
  const glassesLeft = face.bounds.x + (face.bounds.width - glassesWidth) / 2;
  const glassesTop = face.bounds.y + face.bounds.height * 0.3;

  return (
    <View style={StyleSheet.absoluteFill}>
      {/* Face tracking indicator */}
      <View
        style={[
          styles.faceBox,
          {
            left: face.bounds.x,
            top: face.bounds.y,
            width: face.bounds.width,
            height: face.bounds.height,
          },
        ]}
      />
      
      {/* Glasses overlay */}
      {selectedFrame && (
        <View
          style={[
            styles.glassesContainer,
            {
              left: glassesLeft,
              top: glassesTop,
              width: glassesWidth,
              height: glassesHeight,
            },
          ]}
        >
          <Image
            source={{ uri: selectedFrame.imageUrl }}
            style={styles.glassesImage}
            resizeMode="contain"
          />
        </View>
      )}
      
      {/* Face info overlay */}
      <View style={styles.faceInfo}>
        <Text style={styles.faceInfoText}>✓ Face Tracked</Text>
        {selectedFrame && (
          <Text style={styles.frameNameText}>{selectedFrame.name}</Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  noFaceContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  noFaceText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  faceBox: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: 'rgba(108, 99, 255, 0.5)',
    borderRadius: 10,
  },
  glassesContainer: {
    position: 'absolute',
  },
  glassesImage: {
    width: '100%',
    height: '100%',
  },
  faceInfo: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: 'rgba(72, 187, 120, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    alignItems: 'center',
  },
  faceInfoText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  frameNameText: {
    color: '#FFFFFF',
    fontSize: 10,
    marginTop: 2,
  },
});

export default FaceDetectionOverlay;
