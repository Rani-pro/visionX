# Camera Setup Guide for VisionX

## Overview
VisionX now includes live camera functionality in the following screens:
- **Welcome Screen** - Live camera preview with quick access to camera features
- **Take Selfie Screen** - Capture photos with front camera
- **Record Video Screen** - Record videos with front camera
- **AR Try-On Screen** - Live AR try-on with face tracking

## Installation Steps

### 1. Install Dependencies
```bash
cd VisionX
yarn install
# or
npm install
```

### 2. iOS Setup

#### Install Pods
```bash
cd ios
bundle exec pod install
cd ..
```

#### Update Info.plist
Add camera and microphone permissions to `ios/VisionX/Info.plist`:

```xml
<key>NSCameraUsageDescription</key>
<string>VisionX needs camera access for AR try-on, selfies, and video recording</string>
<key>NSMicrophoneUsageDescription</key>
<string>VisionX needs microphone access for video recording</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>VisionX needs photo library access to save your photos and videos</string>
```

### 3. Android Setup

#### Update AndroidManifest.xml
Add permissions to `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
```

#### Update build.gradle
Ensure minimum SDK version is 26 or higher in `android/app/build.gradle`:

```gradle
android {
    defaultConfig {
        minSdkVersion 26
        targetSdkVersion 34
    }
}
```

### 4. Run the App

#### iOS
```bash
yarn ios
# or
npm run ios
```

#### Android
```bash
yarn android
# or
npm run android
```

## Features

### Welcome Screen
- Live camera preview on app launch
- Quick access buttons for:
  - Take Selfie
  - Record Video
  - AR Try-On
  - Explore More Features

### Take Selfie Screen
- Front camera with live preview
- Face frame guide for perfect positioning
- Capture button with visual feedback
- Preview captured photo
- Retake or save options

### Record Video Screen
- Front camera video recording
- Recording timer display
- Recording indicator (red dot)
- Stop recording button
- Preview recorded video
- Retake or save options

### AR Try-On Screen
- Live camera with face tracking
- Virtual glasses overlay
- Capture AR photos
- Real-time preview
- Works without pre-captured selfie

## Troubleshooting

### Camera Permission Issues
If camera permission is denied:
1. Go to device Settings
2. Find VisionX app
3. Enable Camera and Microphone permissions

### iOS Build Issues
```bash
cd ios
pod deintegrate
pod install
cd ..
```

### Android Build Issues
```bash
cd android
./gradlew clean
cd ..
```

### Camera Not Showing
- Ensure permissions are granted
- Check that device has a front camera
- Restart the app
- Check console for error messages

## Dependencies Used
- `react-native-vision-camera` (v5.0.9) - Camera functionality
- `react-native-video` (v6.10.0) - Video playback
- `react-native-image-picker` (v8.2.1) - Fallback image picker

## Navigation Flow
```
Welcome Screen (with camera)
  ├── Take Selfie → Capture → Preview → Save
  ├── Record Video → Record → Preview → Save
  ├── AR Try-On → Live AR → Capture → Save
  └── Explore More → Home Screen
```

## Notes
- All camera screens use the front camera by default
- Camera is automatically activated when screens mount
- Permissions are requested on first use
- Photos and videos are saved to device gallery
- AR Try-On works independently without requiring profile data
