import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';

const RecommendationsScreen = ({ route, navigation }) => {
  const { profile } = route?.params || {};
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    priceRange: 'all',
    brand: 'all',
  });

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = () => {
    // Mock product recommendations
    setTimeout(() => {
      const mockProducts = [
        {
          id: 1,
          name: 'Classic Aviator',
          brand: 'Ray-Ban',
          price: 150,
          image: 'https://via.placeholder.com/200x150/6C63FF/FFFFFF?text=Aviator',
          match: 95,
          features: ['Polarized', 'UV Protection'],
        },
        {
          id: 2,
          name: 'Modern Wayfarer',
          brand: 'Ray-Ban',
          price: 180,
          image: 'https://via.placeholder.com/200x150/48BB78/FFFFFF?text=Wayfarer',
          match: 92,
          features: ['Blue Light', 'Lightweight'],
        },
        {
          id: 3,
          name: 'Sport Pro',
          brand: 'Oakley',
          price: 200,
          image: 'https://via.placeholder.com/200x150/F6AD55/FFFFFF?text=Sport',
          match: 88,
          features: ['Polarized', 'Impact Resistant'],
        },
        {
          id: 4,
          name: 'Elegant Cat-Eye',
          brand: 'Magrabi',
          price: 120,
          image: 'https://via.placeholder.com/200x150/FC8181/FFFFFF?text=Cat-Eye',
          match: 90,
          features: ['Fashion', 'Lightweight'],
        },
        {
          id: 5,
          name: 'Classic Round',
          brand: 'Magrabi',
          price: 100,
          image: 'https://via.placeholder.com/200x150/4299E1/FFFFFF?text=Round',
          match: 85,
          features: ['Vintage Style', 'Durable'],
        },
        {
          id: 6,
          name: 'Rectangle Pro',
          brand: 'Oakley',
          price: 160,
          image: 'https://via.placeholder.com/200x150/9F7AEA/FFFFFF?text=Rectangle',
          match: 87,
          features: ['Blue Light', 'Anti-Glare'],
        },
      ];
      setProducts(mockProducts);
      setLoading(false);
    }, 1500);
  };

  const handleProductPress = (product) => {
    // Use profile from params or create a default one
    const userProfile = profile || {
      selfie: 'https://via.placeholder.com/400x400/6C63FF/FFFFFF?text=User',
      faceShape: 'oval',
      skinTone: 'medium',
    };
    navigation.navigate('ARTryOn', { product, profile: userProfile });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6C63FF" />
        <Text style={styles.loadingText}>Finding perfect matches...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recommended For You</Text>
        <Text style={styles.subtitle}>{products.length} personalized matches</Text>
      </View>

      <ScrollView style={styles.content}>
        {products.map((product) => (
          <TouchableOpacity
            key={product.id}
            style={styles.productCard}
            onPress={() => handleProductPress(product)}
          >
            <Image source={{ uri: product.image }} style={styles.productImage} />
            <View style={styles.productInfo}>
              <View style={styles.productHeader}>
                <Text style={styles.productName}>{product.name}</Text>
                <View style={styles.matchBadge}>
                  <Text style={styles.matchText}>{product.match}% Match</Text>
                </View>
              </View>
              <Text style={styles.productBrand}>{product.brand}</Text>
              <Text style={styles.productPrice}>${product.price}</Text>
              <View style={styles.featuresContainer}>
                {product.features.map((feature, index) => (
                  <View key={index} style={styles.featureTag}>
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
              <TouchableOpacity style={styles.tryButton}>
                <Text style={styles.tryButtonText}>Try with AR →</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity
        style={styles.chatButton}
        onPress={() => navigation.navigate('Chatbot', { profile })}
      >
        <Text style={styles.chatButtonText}>💬 Ask AI Assistant</Text>
      </TouchableOpacity>
    </View>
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
  },
  loadingText: {
    fontSize: 16,
    color: '#718096',
    marginTop: 16,
  },
  header: {
    padding: 20,
    backgroundColor: '#6C63FF',
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 20,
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#E8E6FF',
  },
  content: {
    flex: 1,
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
  },
  productImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#E2E8F0',
  },
  productInfo: {
    padding: 16,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3748',
    flex: 1,
  },
  matchBadge: {
    backgroundColor: '#48BB78',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  matchText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  productBrand: {
    fontSize: 14,
    color: '#718096',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6C63FF',
    marginBottom: 12,
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  featureTag: {
    backgroundColor: '#E8E6FF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  featureText: {
    fontSize: 12,
    color: '#6C63FF',
  },
  tryButton: {
    backgroundColor: '#6C63FF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  tryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  chatButton: {
    backgroundColor: '#48BB78',
    padding: 16,
    margin: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  chatButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default RecommendationsScreen;
