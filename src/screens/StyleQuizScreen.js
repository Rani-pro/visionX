import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const StyleQuizScreen = ({ route, navigation }) => {
  const { analysis = {}, selfie = null } = route.params || {};
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = [
    {
      id: 'lifestyle',
      question: 'What is your daily wear type?',
      options: ['Office', 'Casual', 'Outdoor', 'Mixed'],
    },
    {
      id: 'screenTime',
      question: 'How much screen time do you have daily?',
      options: ['<3 hrs', '3-6 hrs', '6+ hrs'],
    },
    {
      id: 'personality',
      question: 'What describes your style?',
      options: ['Minimalist', 'Bold', 'Trendy', 'Classic', 'Sporty'],
    },
    {
      id: 'fashion',
      question: 'Your fashion preference?',
      options: ['Neutral tones', 'Bright colors', 'Luxury brands', 'Street style'],
    },
    {
      id: 'occasion',
      question: 'Primary usage occasion?',
      options: ['Work', 'Travel', 'Party', 'Driving', 'Sports'],
    },
    {
      id: 'comfort',
      question: 'Comfort preference?',
      options: ['Lightweight', 'Durable', 'Flexible'],
    },
    {
      id: 'brand',
      question: 'Brand inclination?',
      options: ['Premium (Ray-Ban, Oakley)', 'Budget-friendly', 'No preference'],
    },
    {
      id: 'frameType',
      question: 'Frame type preference?',
      options: ['Full-rim', 'Half-rim', 'Rimless'],
    },
    {
      id: 'color',
      question: 'Preferred frame color?',
      options: ['Gold', 'Black', 'Transparent', 'Colored frames'],
    },
    {
      id: 'lens',
      question: 'Lens features needed?',
      options: ['Blue light', 'Polarized', 'Progressive', 'None'],
    },
  ];

  const handleAnswer = (option) => {
    const newAnswers = { ...answers, [questions[currentQuestion].id]: option };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz completed
      const userProfile = {
        ...analysis,
        ...newAnswers,
        selfie,
      };
      navigation.navigate('DNAResult', { profile: userProfile });
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      navigation.goBack();
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
      
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressText}>
          Question {currentQuestion + 1} of {questions.length}
        </Text>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.question}>{questions[currentQuestion].question}</Text>

        <View style={styles.optionsContainer}>
          {questions[currentQuestion].options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.option,
                answers[questions[currentQuestion].id] === option && styles.optionSelected,
              ]}
              onPress={() => handleAnswer(option)}
            >
              <Text
                style={[
                  styles.optionText,
                  answers[questions[currentQuestion].id] === option && styles.optionTextSelected,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

     
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  backButtonText: {
    color: '#6C63FF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6C63FF',
  },
  progressText: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  question: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 24,
    lineHeight: 32,
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  optionSelected: {
    borderColor: '#6C63FF',
    backgroundColor: '#E8E6FF',
  },
  optionText: {
    fontSize: 16,
    color: '#4A5568',
    fontWeight: '500',
  },
  optionTextSelected: {
    color: '#6C63FF',
    fontWeight: '600',
  },
  bottomBackButton: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  bottomBackButtonText: {
    fontSize: 16,
    color: '#6C63FF',
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default StyleQuizScreen;
