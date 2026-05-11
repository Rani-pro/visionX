#!/bin/bash

echo "🎥 Installing VisionX Camera Features..."
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
yarn install

# iOS setup
if [ -d "ios" ]; then
    echo ""
    echo "🍎 Setting up iOS..."
    cd ios
    bundle install
    bundle exec pod install
    cd ..
    echo "✅ iOS setup complete!"
fi

# Android setup
if [ -d "android" ]; then
    echo ""
    echo "🤖 Setting up Android..."
    cd android
    ./gradlew clean
    cd ..
    echo "✅ Android setup complete!"
fi

echo ""
echo "✨ Camera setup complete!"
echo ""
echo "📱 To run the app:"
echo "   iOS:     yarn ios"
echo "   Android: yarn android"
echo ""
echo "📖 See CAMERA_SETUP.md for more details"
