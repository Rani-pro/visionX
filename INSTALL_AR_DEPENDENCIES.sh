#!/bin/bash

echo "🚀 Installing AR Try-On Dependencies..."
echo ""

# Install dependencies
echo "📦 Installing npm packages..."
yarn install

# iOS specific setup
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo ""
    echo "🍎 Setting up iOS dependencies..."
    cd ios
    pod install
    cd ..
    echo "✅ iOS setup complete!"
fi

# Android specific setup
echo ""
echo "🤖 Android setup..."
echo "✅ Android permissions already configured in AndroidManifest.xml"

echo ""
echo "✨ Installation complete!"
echo ""
echo "📱 Next steps:"
echo "1. For iOS: yarn ios"
echo "2. For Android: yarn android"
echo ""
echo "📖 Read AR_SETUP_INSTRUCTIONS.md for testing guide"
echo ""
