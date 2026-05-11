import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { glassFrames } from '../assets/glasses/index';

const AIGenerationScreen = ({ route, navigation }) => {
  const profile = route?.params?.profile || null;
  const [loading, setLoading] = useState(true);
  const [looks, setLooks] = useState([]);

  useEffect(() => {
    if (!profile) {
      Alert.alert(
        'Profile Not Found',
        'Please complete the face analysis first.',
        [
          {
            text: 'Go Back',
            onPress: () => navigation.goBack(),
          },
        ]
      );
      return;
    }
    generateAILooks();
  }, [profile, navigation]);

  const generateAILooks = () => {
    // Simulate AI generation
    setTimeout(() => {
      const mockLooks = [
        {
          id: 1,
          title: 'Formal Office Look',
          description: 'Professional style with classic frames',
          image: glassFrames.aviator,
        },
        {
          id: 2,
          title: 'Beach Casual',
          description: 'Relaxed vibes with trendy sunglasses',
          image: glassFrames.wayfarer,
        },
        {
          id: 3,
          title: 'Evening Party',
          description: 'Elegant frames for special occasions',
          image: glassFrames.round,
        },
        {
          id: 4,
          title: 'Casual Day Out',
          description: 'Comfortable everyday eyewear',
          image: glassFrames.clubmaster,
        },
        {
          id: 5,
          title: 'Sports & Active',
          description: 'Performance eyewear for activities',
          image: glassFrames.catEye,
        },
      ];
      
      // Log all image URLs for debugging
      console.log('[AIGeneration] Generated looks with image URLs:');
      mockLooks.forEach(look => {
        console.log(`  - ${look.title}: ${look.image}`);
        console.log(`    URL valid: ${!!look.image}`);
        console.log(`    URL type: ${typeof look.image}`);
      });
      
      setLooks(mockLooks);
      setLoading(false);
    }, 2000);
  };

  if (!profile) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>❌ Profile data not found</Text>
        <Text style={styles.errorSubtext}>Please complete the face analysis first</Text>
        <TouchableOpacity
          style={styles.errorBackButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.errorBackButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6C63FF" />
        <Text style={styles.loadingText}>Generating AI-Enhanced Looks...</Text>
        <Text style={styles.loadingSubtext}>
          Creating personalized visuals based on your profile
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎨 Your AI-Generated Looks</Text>
        <Text style={styles.subtitle}>See yourself in different styles</Text>
      </View>

      <View style={styles.content}>
        {looks.map((look) => (
          <View key={look.id} style={styles.lookCard}>
            <Image 
              source={{ uri: look.image }} 
              style={styles.lookImage}
              resizeMode="contain"
              onError={(error) => {
                console.log('[AIGeneration] ❌ Image load error:', error.nativeEvent?.error);
                console.log('[AIGeneration] Failed URL:', look.image);
                console.log('[AIGeneration] Look title:', look.title);
              }}
              onLoad={() => {
                console.log('[AIGeneration] ✅ Image loaded successfully:', look.title);
                console.log('[AIGeneration] URL:', look.image);
              }}
              onLoadStart={() => {
                console.log('[AIGeneration] 🔄 Loading image for:', look.title);
                console.log('[AIGeneration] URL:', look.image);
              }}
            />
            <View style={styles.lookInfo}>
              <Text style={styles.lookTitle}>{look.title}</Text>
              <Text style={styles.lookDescription}>{look.description}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          💡 These AI-generated images show how different eyewear styles complement your face shape and personal style.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.continueButton}
        onPress={() => navigation.navigate('Recommendations', { profile })}
      >
        <Text style={styles.continueButtonText}>Browse Recommendations →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 20,
  },
  loadingText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2D3748',
    marginTop: 20,
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#718096',
    marginTop: 8,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 20,
  },
  errorText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#E53E3E',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorSubtext: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 24,
    textAlign: 'center',
  },
  errorBackButton: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  errorBackButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    padding: 24,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 24,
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E8E6FF',
  },
  content: {
    padding: 16,
  },
  lookCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lookImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#E2E8F0',
  },
  lookInfo: {
    padding: 16,
  },
  lookTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 4,
  },
  lookDescription: {
    fontSize: 14,
    color: '#718096',
  },
  infoBox: {
    backgroundColor: '#E8E6FF',
    padding: 16,
    margin: 16,
    borderRadius: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#4A5568',
    lineHeight: 20,
  },
  continueButton: {
    backgroundColor: '#48BB78',
    padding: 18,
    margin: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 32,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AIGenerationScreen;
