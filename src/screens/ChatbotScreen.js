import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const ChatbotScreen = ({ route, navigation }) => {
  const { profile } = route.params;
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your VisionX AI assistant. I can help you find the perfect eyewear. Ask me anything!",
      sender: 'bot',
    },
  ]);
  const [inputText, setInputText] = useState('');

  const getAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('driving') || lowerMessage.includes('drive')) {
      return "For driving, I recommend polarized sunglasses to reduce glare. Based on your profile, the Ray-Ban Aviator with polarized lenses would be perfect. They offer excellent UV protection and reduce eye strain.";
    }
    
    if (lowerMessage.includes('round face') || lowerMessage.includes('face shape')) {
      return `Your face shape is ${profile.faceShape}. For your face shape, I recommend angular frames like Rectangle or Square styles. They create a nice contrast and balance your features.`;
    }
    
    if (lowerMessage.includes('wedding') || lowerMessage.includes('formal')) {
      return "For formal events like weddings, I suggest elegant frames in classic colors. The Cat-eye or Wayfarer styles in black or tortoise would complement formal attire beautifully.";
    }
    
    if (lowerMessage.includes('price') || lowerMessage.includes('budget')) {
      return "We have options for every budget! Premium brands like Ray-Ban and Oakley range from $150-$250. We also have quality budget-friendly options starting at $80. What's your preferred price range?";
    }
    
    if (lowerMessage.includes('blue light') || lowerMessage.includes('screen')) {
      return `Since you spend ${profile.screenTime || '6+ hrs'} on screens daily, I highly recommend blue light blocking lenses. They reduce eye strain and improve sleep quality. Many of our frames can be fitted with blue light lenses.`;
    }
    
    if (lowerMessage.includes('sport') || lowerMessage.includes('gym')) {
      return "For sports and active lifestyles, I recommend the Oakley Sport Pro series. They're impact-resistant, lightweight, and have excellent grip. Perfect for running, cycling, or gym workouts!";
    }
    
    return "That's a great question! Based on your profile, I can recommend eyewear that matches your style and needs. Could you tell me more about the specific occasion or feature you're looking for?";
  };

  const sendMessage = () => {
    if (inputText.trim() === '') return;

    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
    };

    setMessages([...messages, userMessage]);
    setInputText('');

    // Simulate AI response
    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        text: getAIResponse(inputText),
        sender: 'bot',
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const quickQuestions = [
    'Best sunglasses for driving?',
    'What suits a round face?',
    'Frames for formal events?',
    'Blue light protection?',
  ];

  const handleQuickQuestion = (question) => {
    setInputText(question);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>💬 AI Assistant</Text>
        <Text style={styles.headerSubtitle}>Ask me anything about eyewear</Text>
      </View>

      <ScrollView
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
      >
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageBubble,
              message.sender === 'user' ? styles.userBubble : styles.botBubble,
            ]}
          >
            <Text
              style={[
                styles.messageText,
                message.sender === 'user' ? styles.userText : styles.botText,
              ]}
            >
              {message.text}
            </Text>
          </View>
        ))}
      </ScrollView>

      {messages.length === 1 && (
        <View style={styles.quickQuestionsContainer}>
          <Text style={styles.quickQuestionsTitle}>Quick Questions:</Text>
          <View style={styles.quickQuestions}>
            {quickQuestions.map((question, index) => (
              <TouchableOpacity
                key={index}
                style={styles.quickQuestionButton}
                onPress={() => handleQuickQuestion(question)}
              >
                <Text style={styles.quickQuestionText}>{question}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type your question..."
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E8E6FF',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#6C63FF',
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: '#FFFFFF',
  },
  botText: {
    color: '#2D3748',
  },
  quickQuestionsContainer: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  quickQuestionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#718096',
    marginBottom: 12,
  },
  quickQuestions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickQuestionButton: {
    backgroundColor: '#E8E6FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  quickQuestionText: {
    fontSize: 13,
    color: '#6C63FF',
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: '#6C63FF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    justifyContent: 'center',
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ChatbotScreen;
