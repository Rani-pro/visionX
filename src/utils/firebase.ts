import analytics from '@react-native-firebase/analytics';
import crashlytics from '@react-native-firebase/crashlytics';

// Analytics Functions
export const logScreenView = async (screenName: string) => {
  await analytics().logScreenView({
    screen_name: screenName,
    screen_class: screenName,
  });
};

export const logEvent = async (eventName: string, params?: object) => {
  await analytics().logEvent(eventName, params);
};

export const setUserId = async (userId: string) => {
  await analytics().setUserId(userId);
  await crashlytics().setUserId(userId);
};

export const setUserProperty = async (name: string, value: string) => {
  await analytics().setUserProperty(name, value);
};

// Crashlytics Functions
export const logError = (error: Error, context?: string) => {
  if (context) {
    crashlytics().log(context);
  }
  crashlytics().recordError(error);
};

export const logCrash = (message: string) => {
  crashlytics().log(message);
};

export const setUserAttributes = async (attributes: {
  email?: string;
  username?: string;
  [key: string]: string | undefined;
}) => {
  if (attributes.email) {
    await crashlytics().setAttribute('email', attributes.email);
  }
  if (attributes.username) {
    await crashlytics().setAttribute('username', attributes.username);
  }
  
  // Set custom attributes
  for (const [key, value] of Object.entries(attributes)) {
    if (value && key !== 'email' && key !== 'username') {
      await crashlytics().setAttribute(key, value);
    }
  }
};

// Test crash function (only for testing)
export const testCrash = () => {
  crashlytics().crash();
};
