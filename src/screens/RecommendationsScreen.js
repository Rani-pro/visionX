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

const RecommendationsScreen = ({ route, navigation }) => {
  const profile = route?.params?.profile || null;
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);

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
    loadRecommendations();
  }, [profile, navigation]);

  const loadRecommendations = () => {
    setTimeout(() => {
      const mockRecommendations = [
        {
          id: 1,
          name: 'Classic Aviator',
          brand: 'Ray-Ban',
          price: '$159.99',
          rating: 4.8,
          image: glassFrames.aviator,
          matchScore: 95,
        },
        {
          id: 2,
          name: 'Modern Wayfarer',
          brand: 'Oakley',
          price: '$189.99',
          rating: 4.7,
          image: glassFrames.wayfarer,
          matchScore: 92,
        },
        {
          id: 3,
          name: 'Round Vintage',
          brand: 'Persol',
          price: '$199.99',
          rating: 4.9,
          image: glassFrames.round,
          matchScore: 88,
        },
        {
          id: 4,
          name: 'Clubmaster Style',
          brand: 'Ray-Ban',
          price: '$169.99',
          rating: 4.6,
          image: glassFrames.clubmaster,
          matchScore: 85,
        },
        {
          id: 5,
          name: 'Cat Eye Elegance',
          brand: 'Gucci',
          price: '$249.99',
          rating: 4.8,
          image: glassFrames.catEye,
          matchScore: 82,
        },
      ];
      
      setRecommendations(mockRecommendations);
      setLoading(false);
    }, 1500);
  };

  const handleAddToCart = (item) => {
    Alert.alert(
      'Add to Cart',
      `Add ${item.name} to your cart?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Add',
          onPress: () => {
            Alert.alert('Success', 'Item added to cart!');
          },
        },
      ]
    );
  };

  const handleTryOn = (item) => {
    navigation.navigate('ARTryOn', { product: item, profile });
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
        <Text style={styles.loadingText}>Finding Perfect Matches...</Text>
        <Text style={styles.loadingSubtext}>
          Analyzing your profile for personalized recommendations
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>👓 Recommended For You</Text>
        <Text style={styles.subtitle}>
          Based on your face shape and style preferences
        </Text>
      </View>

      <View style={styles.content}>
        {recommendations.map((item) => (
          <View key={item.id} style={styles.productCard}>
            <View style={styles.matchBadge}>
              <Text style={styles.matchText}>{item.matchScore}% Match</Text>
            </View>
            
            <Image 
              source={{ uri: item.image }} 
              style={styles.productImage}
              resizeMode="contain"
            />
            
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productBrand}>{item.brand}</Text>
              
              <View style={styles.ratingRow}>
                <Text style={styles.rating}>⭐ {item.rating}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
              
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.tryOnButton}
                  onPress={() => handleTryOn(item)}
                >
                  <Text style={styles.tryOnButtonText}>Try On AR</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={styles.addToCartButton}
                  onPress={() => handleAddToCart(item)}
                >
                  <Text style={styles.addToCartButtonText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          💡 These recommendations are personalized based on your face analysis and style quiz results.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.viewCartButton}
        onPress={() => navigation.navigate('Cart')}
      >
        <Text style={styles.viewCartButtonText}>View Cart →</Text>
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
    textAlign: 'center',
  },
  content: {
    padding: 16,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  matchBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#48BB78',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    zIndex: 1,
  },
  matchText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  productImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#E2E8F0',
  },
  productInfo: {
    padding: 16,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 4,
  },
  productBrand: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  rating: {
    fontSize: 14,
    color: '#4A5568',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6C63FF',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tryOnButton: {
    flex: 1,
    backgroundColor: '#6C63FF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  tryOnButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  addToCartButton: {
    flex: 1,
    backgroundColor: '#48BB78',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addToCartButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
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
  viewCartButton: {
    backgroundColor: '#6C63FF',
    padding: 18,
    margin: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 32,
  },
  viewCartButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default RecommendationsScreen;
