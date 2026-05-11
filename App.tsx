import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import analytics from '@react-native-firebase/analytics';
import crashlytics from '@react-native-firebase/crashlytics';

// @ts-ignore
import SplashScreen from './src/screens/SplashScreen';
// @ts-ignore
import AuthScreen from './src/screens/AuthScreen';
// @ts-ignore
import WelcomeScreen from './src/screens/WelcomeScreen';
// @ts-ignore
import TakeSelfieScreen from './src/screens/TakeSelfieScreen';
// @ts-ignore
import RecordVideoScreen from './src/screens/RecordVideoScreen';
// @ts-ignore
import HomeScreen from './src/screens/HomeScreen';
// @ts-ignore
import DashboardScreen from './src/screens/DashboardScreen';
// @ts-ignore
import OnboardingScreen from './src/screens/OnboardingScreen';
// @ts-ignore
import StyleQuizScreen from './src/screens/StyleQuizScreen';
// @ts-ignore
import FaceAnalysisScreen from './src/screens/FaceAnalysisScreen';
// @ts-ignore
import DNAResultScreen from './src/screens/DNAResultScreen';
// @ts-ignore
import AIGenerationScreen from './src/screens/AIGenerationScreen';
// @ts-ignore
import RecommendationsScreen from './src/screens/RecommendationsScreen';
// @ts-ignore
import ARTryOnScreen from './src/screens/ARTryOnScreen';
// @ts-ignore
import ChatbotScreen from './src/screens/ChatbotScreen';
// @ts-ignore
import CartScreen from './src/screens/CartScreen';
// @ts-ignore
import CheckoutScreen from './src/screens/CheckoutScreen';
// @ts-ignore
import FinalPolishScreen from './src/screens/FinalPolishScreen';
import FirebaseTestScreen from './src/screens/FirebaseTestScreen';


const Stack = createNativeStackNavigator();

function App(): React.JSX.Element {
  useEffect(() => {
    // Enable Crashlytics crash reporting
    crashlytics().setCrashlyticsCollectionEnabled(true);
    
    // Log app opened event
    analytics().logAppOpen();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#6C63FF',
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="TakeSelfie"
            component={TakeSelfieScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="RecordVideo"
            component={RecordVideoScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Splash"
            component={SplashScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Auth"
            component={AuthScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'VisionX Home' }}
          />
          <Stack.Screen
            name="Dashboard"
            component={DashboardScreen}
            options={{ title: 'Dashboard' }}
          />
          <Stack.Screen
            name="Onboarding"
            component={OnboardingScreen}
            options={{ title: 'VisionX' }}
          />
          <Stack.Screen
            name="StyleQuiz"
            component={StyleQuizScreen}
            options={{ title: 'Style Quiz' }}
          />
          <Stack.Screen
            name="FaceAnalysis"
            component={FaceAnalysisScreen}
            options={{ title: 'Face Analysis' }}
          />
          <Stack.Screen
            name="DNAResult"
            component={DNAResultScreen}
            options={{ title: 'Your Eyewear DNA' }}
          />
          <Stack.Screen
            name="AIGeneration"
            component={AIGenerationScreen}
            options={{ title: 'AI Looks' }}
          />
          <Stack.Screen
            name="Recommendations"
            component={RecommendationsScreen}
            options={{ title: 'Recommendations' }}
          />
          <Stack.Screen
            name="ARTryOn"
            component={ARTryOnScreen}
            options={{ title: 'AR Try-On' }}
          />
          <Stack.Screen
            name="Chatbot"
            component={ChatbotScreen}
            options={{ title: 'AI Assistant' }}
          />
          <Stack.Screen
            name="Cart"
            component={CartScreen}
            options={{ title: 'Shopping Cart' }}
          />
          <Stack.Screen
            name="Checkout"
            component={CheckoutScreen}
            options={{ title: 'Checkout' }}
          />
          <Stack.Screen
            name="FinalPolish"
            component={FinalPolishScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="FirebaseTest"
            component={FirebaseTestScreen}
            options={{ title: 'Firebase Test' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
