# Firebase Analytics & Crashlytics Setup Guide

## ✅ Completed Steps

### 1. Dependencies Installed
- `@react-native-firebase/app`
- `@react-native-firebase/analytics`
- `@react-native-firebase/crashlytics`

### 2. Android Configuration ✅
- Added Firebase plugins to `android/build.gradle`
- Added Firebase dependencies to `android/app/build.gradle`
- Firebase BOM version: 33.7.0

### 3. iOS Configuration ✅
- Added Firebase pods to `ios/Podfile`
- Firebase Analytics and Crashlytics configured

### 4. App Integration ✅
- Firebase initialized in `App.tsx`
- Utility functions created in `src/utils/firebase.ts`

## 🚨 Important: iOS Pod Install Issue

**Problem**: React Native 0.85.3 has a known issue with directory paths containing spaces.

**Your project path**: `/Users/macmini/Desktop/untitled folder 4/VisionX`

**Solution Options**:

### Option 1: Rename Directory (Recommended)
```bash
# Move project to path without spaces
cd ~/Desktop
mv "untitled folder 4" untitled-folder-4
cd untitled-folder-4/VisionX
cd ios
bundle exec pod install
```

### Option 2: Build from Source
```bash
cd VisionX/ios
export BUILD_FROM_SOURCE=1
bundle exec pod install
```

## 📱 Android Setup

### 1. Add google-services.json
Place your `google-services.json` file in:
```
VisionX/android/app/google-services.json
```

### 2. Build Android
```bash
cd VisionX
yarn android
```

## 🍎 iOS Setup

### 1. Add GoogleService-Info.plist
Place your `GoogleService-Info.plist` file in:
```
VisionX/ios/GoogleService-Info.plist
```

### 2. Install Pods (After fixing path issue)
```bash
cd VisionX/ios
bundle exec pod install
```

### 3. Build iOS
```bash
cd VisionX
yarn ios
```

## 🔥 Firebase Usage Examples

### Track Screen Views
```typescript
import { logScreenView } from './src/utils/firebase';

// In your screen component
useEffect(() => {
  logScreenView('HomeScreen');
}, []);
```

### Log Custom Events
```typescript
import { logEvent } from './src/utils/firebase';

logEvent('button_clicked', {
  button_name: 'purchase',
  screen: 'ProductDetails'
});
```

### Set User ID
```typescript
import { setUserId } from './src/utils/firebase';

// After user login
setUserId('user123');
```

### Log Errors
```typescript
import { logError } from './src/utils/firebase';

try {
  // Your code
} catch (error) {
  logError(error, 'Error in payment processing');
}
```

### Test Crashlytics (Development Only)
```typescript
import { testCrash } from './src/utils/firebase';

// This will crash the app to test Crashlytics
testCrash();
```

## 📊 Verify Setup

### Android
1. Run the app: `yarn android`
2. Check Firebase Console > Analytics > Events (wait 24 hours for first data)
3. Check Firebase Console > Crashlytics

### iOS
1. Run the app: `yarn ios`
2. Check Firebase Console > Analytics > Events (wait 24 hours for first data)
3. Check Firebase Console > Crashlytics

## 🔧 Troubleshooting

### Analytics not showing data
- Wait 24 hours for first data to appear
- Check internet connection
- Verify google-services files are correctly placed

### Crashlytics not working
- Make sure you've built a release version at least once
- Check that Crashlytics is enabled in Firebase Console
- For iOS, ensure dSYM files are uploaded

### Build errors
- Clean build: `cd android && ./gradlew clean`
- Clean iOS: `cd ios && rm -rf Pods Podfile.lock && pod install`
- Clear Metro cache: `yarn start --reset-cache`

## 📚 Available Firebase Functions

All functions are available in `src/utils/firebase.ts`:

- `logScreenView(screenName)` - Track screen views
- `logEvent(eventName, params)` - Log custom events
- `setUserId(userId)` - Set user identifier
- `setUserProperty(name, value)` - Set user properties
- `logError(error, context)` - Log errors to Crashlytics
- `logCrash(message)` - Log crash messages
- `setUserAttributes(attributes)` - Set user attributes for Crashlytics
- `testCrash()` - Test crash reporting (dev only)

## ✨ Next Steps

1. Fix the iOS path issue (rename directory)
2. Add your Firebase config files
3. Run `pod install` in iOS
4. Build and test both platforms
5. Check Firebase Console for data

## 🎯 Firebase Console Links

- Analytics: https://console.firebase.google.com/project/_/analytics
- Crashlytics: https://console.firebase.google.com/project/_/crashlytics
