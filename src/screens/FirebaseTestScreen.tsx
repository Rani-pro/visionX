import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {
  logScreenView,
  logEvent,
  setUserId,
  setUserProperty,
  logError,
  setUserAttributes,
} from '../utils/firebase';

const FirebaseTestScreen = () => {
  useEffect(() => {
    // Log screen view when component mounts
    logScreenView('FirebaseTestScreen');
  }, []);

  const handleLogEvent = async () => {
    try {
      await logEvent('test_button_clicked', {
        button_name: 'Test Event',
        timestamp: new Date().toISOString(),
      });
      Alert.alert('Success', 'Event logged successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to log event');
    }
  };

  const handleSetUserId = async () => {
    try {
      await setUserId('test_user_123');
      Alert.alert('Success', 'User ID set successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to set user ID');
    }
  };

  const handleSetUserProperty = async () => {
    try {
      await setUserProperty('favorite_color', 'blue');
      Alert.alert('Success', 'User property set successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to set user property');
    }
  };

  const handleLogError = () => {
    try {
      // Simulate an error
      throw new Error('This is a test error for Crashlytics');
    } catch (error) {
      logError(error as Error, 'Test error from FirebaseTestScreen');
      Alert.alert('Success', 'Error logged to Crashlytics!');
    }
  };

  const handleSetUserAttributes = async () => {
    try {
      await setUserAttributes({
        email: 'test@example.com',
        username: 'testuser',
        subscription: 'premium',
      });
      Alert.alert('Success', 'User attributes set successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to set user attributes');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Firebase Test Screen</Text>
        <Text style={styles.subtitle}>
          Test Firebase Analytics & Crashlytics
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Analytics Tests</Text>

        <TouchableOpacity style={styles.button} onPress={handleLogEvent}>
          <Text style={styles.buttonText}>Log Custom Event</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleSetUserId}>
          <Text style={styles.buttonText}>Set User ID</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={handleSetUserProperty}>
          <Text style={styles.buttonText}>Set User Property</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Crashlytics Tests</Text>

        <TouchableOpacity style={styles.button} onPress={handleLogError}>
          <Text style={styles.buttonText}>Log Test Error</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={handleSetUserAttributes}>
          <Text style={styles.buttonText}>Set User Attributes</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>ℹ️ Important Notes:</Text>
        <Text style={styles.infoText}>
          • Analytics data may take up to 24 hours to appear in Firebase Console
        </Text>
        <Text style={styles.infoText}>
          • Crashlytics requires a release build for full functionality
        </Text>
        <Text style={styles.infoText}>
          • Check Firebase Console to verify data is being received
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#6C63FF',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  section: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#6C63FF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  infoBox: {
    backgroundColor: '#FFF3CD',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFE69C',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#856404',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#856404',
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default FirebaseTestScreen;
