import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';

const DNAResultScreen = ({ route, navigation }) => {
  const { profile } = route?.params || {};

  if (!profile) {
    return (
      <View style={styles.container}>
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
      </View>
    );
  }

  const getRecommendedFrames = () => {
    const { faceShape } = profile;
    const frames = {
      Oval: ['Aviator', 'Wayfarer', 'Cat-eye', 'Rectangle'],
      Round: ['Rectangle', 'Square', 'Aviator'],
      Square: ['Round', 'Oval', 'Aviator'],
      Heart: ['Cat-eye', 'Round', 'Aviator'],
      Diamond: ['Oval', 'Cat-eye', 'Rectangle'],
    };
    return frames[faceShape] || ['Aviator', 'Wayfarer', 'Rectangle'];
  };

  const getColorPalette = () => {
    const { skinTone } = profile;
    const colors = {
      Warm: ['Gold', 'Brown', 'Tortoise', 'Warm metallics'],
      Cool: ['Silver', 'Black', 'Blue', 'Cool metallics'],
      Neutral: ['Black', 'Tortoise', 'Gray', 'Any metallic'],
    };
    return colors[skinTone] || ['Black', 'Tortoise', 'Gray'];
  };

  const getLensRecommendations = () => {
    const recommendations = [];
    if (profile.screenTime === '6+ hrs') {
      recommendations.push('Blue light protection');
    }
    if (profile.occasion === 'Driving' || profile.occasion === 'Sports') {
      recommendations.push('Polarized lenses');
    }
    if (profile.screenTime === '3-6 hrs' || profile.screenTime === '6+ hrs') {
      recommendations.push('Anti-glare coating');
    }
    return recommendations.length > 0 ? recommendations : ['Standard lenses'];
  };

  const getStyleClassification = () => {
    const { personality, fashion } = profile;
    if (personality === 'Bold' || fashion === 'Bright colors') return 'Trendy & Bold';
    if (personality === 'Minimalist' || fashion === 'Neutral tones') return 'Minimalist & Classic';
    if (personality === 'Sporty') return 'Sporty & Active';
    if (fashion === 'Luxury brands') return 'Luxury & Premium';
    return 'Casual & Versatile';
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🧬 Your Eyewear DNA</Text>
        <Text style={styles.subtitle}>Personalized Profile</Text>
      </View>

      {profile.selfie && (
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: profile.selfie }} 
            style={styles.selfieImage}
            onError={(error) => {
              console.log('DNA result selfie image error:', error.nativeEvent.error);
              console.log('Failed URL:', profile.selfie);
            }}
          />
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Face Analysis</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Face Shape:</Text>
          <Text style={styles.value}>{profile.faceShape}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Skin Tone:</Text>
          <Text style={styles.value}>{profile.skinTone}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Eye Color:</Text>
          <Text style={styles.value}>{profile.eyeColor}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👓 Recommended Frame Shapes</Text>
        <View style={styles.tagsContainer}>
          {getRecommendedFrames().map((frame, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{frame}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎨 Ideal Color Palette</Text>
        <View style={styles.tagsContainer}>
          {getColorPalette().map((color, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{color}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔍 Lens Recommendations</Text>
        <View style={styles.tagsContainer}>
          {getLensRecommendations().map((lens, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{lens}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>✨ Style Classification</Text>
        <Text style={styles.styleText}>{getStyleClassification()}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📝 Your Preferences</Text>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Lifestyle:</Text>
          <Text style={styles.value}>{profile.lifestyle}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Brand:</Text>
          <Text style={styles.value}>{profile.brand}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Comfort:</Text>
          <Text style={styles.value}>{profile.comfort}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.continueButton}
        onPress={() => navigation.navigate('AIGeneration', { profile })}
      >
        <Text style={styles.continueButtonText}>Generate AI Looks →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  imageContainer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 12,
  },
  selfieImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  section: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    margin: 16,
    marginTop: 0,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#2D3748',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    color: '#718096',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#E8E6FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tagText: {
    color: '#6C63FF',
    fontWeight: '600',
    fontSize: 14,
  },
  styleText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6C63FF',
    textAlign: 'center',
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

export default DNAResultScreen;
