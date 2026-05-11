/**
 * Face Detector Configuration
 * Configuration options for vision-camera-face-detector
 */

export const faceDetectorConfig = {
  // Performance mode: 'fast' or 'accurate'
  // 'fast' - optimized for speed, good for real-time AR
  // 'accurate' - more precise but slower
  performanceMode: 'fast',
  
  // Landmark detection: 'none', 'all', or 'contours'
  // 'none' - no landmarks (fastest)
  // 'all' - detect all facial landmarks
  // 'contours' - detect face contours
  landmarkMode: 'none',
  
  // Contour detection: 'none' or 'all'
  contourMode: 'none',
  
  // Classification: detect smiling, eyes open, etc.
  classificationMode: 'none',
  
  // Minimum face size (0.0 - 1.0)
  // Smaller values detect smaller faces but may impact performance
  minFaceSize: 0.15,
  
  // Tracking: enable face tracking between frames
  // Improves performance by tracking faces across frames
  trackingEnabled: true,
};

/**
 * Glasses positioning configuration
 */
export const glassesConfig = {
  // Width of glasses relative to face width (0.0 - 1.0)
  widthRatio: 0.85,
  
  // Height of glasses relative to width
  heightRatio: 0.35,
  
  // Vertical position from top of face (0.0 - 1.0)
  // 0.32 positions glasses at typical eye level
  verticalPosition: 0.32,
  
  // Horizontal offset for centering
  horizontalCenterOffset: 0.5,
};

/**
 * Camera configuration
 */
export const cameraConfig = {
  // Preferred camera position
  position: 'front',
  
  // Photo quality settings
  photoQuality: {
    flash: 'off',
    enableShutterSound: false,
    qualityPrioritization: 'balanced', // 'speed', 'balanced', or 'quality'
  },
  
  // Frame processor settings
  frameProcessor: {
    // Process every Nth frame to improve performance
    // 1 = process every frame, 2 = every other frame, etc.
    frameSkip: 1,
  },
};

/**
 * UI configuration
 */
export const uiConfig = {
  // Colors
  colors: {
    faceBoxBorder: 'rgba(108, 99, 255, 0.6)',
    trackingIndicatorActive: '#48BB78',
    trackingIndicatorInactive: '#F6AD55',
    overlayBackground: 'rgba(0, 0, 0, 0.3)',
  },
  
  // Timing
  timing: {
    cameraInitTimeout: 5000, // ms
    photoProcessingTimeout: 3000, // ms
  },
  
  // Messages
  messages: {
    noFace: '👤 Position your face in the frame',
    faceTracked: '✓ Face Tracked',
    noFaceDetected: '⚠ No Face',
    initializing: '⏳ Initializing...',
    processing: '⏳ Processing...',
  },
};

export default {
  faceDetectorConfig,
  glassesConfig,
  cameraConfig,
  uiConfig,
};
