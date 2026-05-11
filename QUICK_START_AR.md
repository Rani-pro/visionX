# Quick Start: AR Try-On Feature

## 🚀 Quick Setup (2 minutes)

### 1. Install Dependencies
```bash
cd VisionX
yarn install
```

### 2. iOS Setup (if testing on iOS)
```bash
cd ios
pod install
cd ..
```

### 3. Run the App
```bash
# For iOS
yarn ios

# For Android
yarn android
```

## 📱 How to Use AR Try-On

### Step 1: Navigate to AR Try-On
- Open the app
- Go to Recommendations screen
- Tap "Try with AR" on any glasses product

### Step 2: Grant Camera Permission
- App will request camera permission
- Tap "Grant Permission"
- Permission is required for AR functionality

### Step 3: Start AR Session
- Tap "Start AR Try-On" button
- Camera will open in selfie mode
- Wait for initialization (2-3 seconds)

### Step 4: Position Your Face
- Hold phone at arm's length
- Position your face in the frame
- Ensure good lighting
- Face detection indicator will turn green when face is detected

### Step 5: Try Different Frames
- Scroll through AI-suggested frames at the bottom
- Tap any frame to switch instantly
- Glasses will overlay on your face in real-time
- Move your head to see tracking in action

### Step 6: Capture Photo
- Once satisfied with a frame, tap "📷 Capture"
- Button is only enabled when face is detected
- Photo will be saved automatically
- You'll see a success message

### Step 7: Add to Cart
- Tap "Add to Cart" to purchase
- Or tap "Stop AR" to exit and try more frames

## ✨ Features

### Real-Time Face Detection
- Uses Google ML Kit for accurate face detection
- Tracks face movement smoothly
- Works in various lighting conditions
- Provides visual feedback (green = detected, orange = no face)

### Dynamic Glasses Overlay
- Glasses automatically positioned at eye level
- Scales proportionally to your face size
- Tracks your head movement in real-time
- Switches frames instantly

### AI-Powered Suggestions
- Gemini AI suggests frames based on your profile
- Multiple styles to choose from
- Horizontal scrollable frame selector
- Visual indication of selected frame

### Smart Photo Capture
- Only enabled when face is detected
- Prevents blurry or incomplete captures
- Shows processing indicator
- Saves to device automatically

## 🎯 Tips for Best Results

### Lighting
- Use natural light or bright indoor lighting
- Avoid backlighting (light behind you)
- Ensure face is evenly lit

### Positioning
- Hold phone at arm's length
- Keep face centered in frame
- Look directly at camera
- Avoid extreme angles

### Movement
- Move slowly for smooth tracking
- Keep face in frame
- Avoid sudden movements
- Try different angles to see how glasses look

## 🔧 Troubleshooting

### Face Not Detected
**Problem**: Orange indicator shows "⚠ No Face"

**Solutions**:
- Improve lighting
- Move closer to camera
- Center your face in frame
- Remove obstructions (hands, hair)
- Ensure camera lens is clean

### Glasses Not Aligned
**Problem**: Glasses appear too high/low or too big/small

**Solutions**:
- This is normal variation based on face detection
- Try repositioning your face
- Ensure face is centered and upright
- If persistent, contact support

### Camera Not Starting
**Problem**: Black screen or error message

**Solutions**:
- Check camera permissions in device settings
- Close other apps using camera
- Restart the app
- Restart your device

### App Crashes
**Problem**: App closes unexpectedly

**Solutions**:
- Update to latest app version
- Clear app cache
- Reinstall the app
- Report issue to support

### Poor Performance
**Problem**: Laggy or slow tracking

**Solutions**:
- Close background apps
- Restart device
- Ensure device meets minimum requirements
- Check available storage space

## 📊 System Requirements

### iOS
- iOS 13.0 or later
- iPhone 6s or newer
- Front-facing camera
- 100MB free storage

### Android
- Android 7.0 (API 24) or later
- Front-facing camera
- Google Play Services
- 100MB free storage

## 🔒 Privacy & Security

### Data Collection
- Face detection runs entirely on-device
- No face data is sent to servers
- Photos are saved locally only
- Camera access only when AR is active

### Permissions
- **Camera**: Required for AR functionality
- **Photo Library**: Optional for saving photos
- All permissions can be revoked in device settings

## 🆘 Need Help?

### Common Questions

**Q: Why do I need camera permission?**
A: AR Try-On uses your camera to show how glasses look on your face in real-time.

**Q: Is my face data stored or shared?**
A: No. Face detection happens on your device. No face data is sent to servers.

**Q: Can I use AR Try-On without internet?**
A: Camera and face detection work offline. Frame suggestions require internet.

**Q: Why are some frames not loading?**
A: Check your internet connection. Frame images are loaded from the cloud.

**Q: Can I share my AR photos?**
A: Yes! Photos are saved to your device and can be shared from your photo library.

### Still Having Issues?

1. Check AR_TRYON_SETUP.md for detailed technical documentation
2. Review troubleshooting section above
3. Contact support with:
   - Device model and OS version
   - Description of the issue
   - Screenshots if possible

## 🎉 Enjoy Your AR Try-On Experience!

The AR Try-On feature makes shopping for glasses fun and easy. Try different styles, see how they look on you, and find your perfect match!

Happy shopping! 🕶️
