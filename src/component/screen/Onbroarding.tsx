import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type OnboardingProps = {
  navigation?: {
    goBack?: () => void;
    navigate?: (screen: string, params?: any) => void;
  };
};

const COLORS = {
  background: '#FBF7F4',
  navy: '#243257',
  burgundy: '#8E2442',
  darkBurgundy: '#571428',
  white: '#FFFFFF',
  line: '#CBD5E1',
  badge: '#FDF1DC',
  gold: '#7A5A12',
  title: '#1B2336',
  description: '#5B6478',
};

const STEPS = [
  {
    title: 'Toutes les ressources de ta filière, au même endroit',
    description:
      'Anciens sujets, corrigés, cours et TD classés par filière, niveau, matière et année.',
  },
  {
    title: 'Partage directement avec vos camarades',
    description:
      'Des ressources pour tous les niveaux, du collège au supérieur.',
  },
  {
    title: 'Tes documents restent visibles sans Internet',
    description: 'Télécharge tes documents, même sans Internet.',
  },
];

function Illustration() {
  return (
    <View style={styles.illustration}>
      <View style={styles.documents}>
        <View style={[styles.document, styles.documentBack]} />
        <View style={[styles.document, styles.documentMiddle]} />

        <View style={[styles.document, styles.documentFront]}>
          <View style={styles.documentTitle} />
          <View style={[styles.documentLine, styles.lineLong]} />
          <View style={[styles.documentLine, styles.lineShort]} />
          <View style={[styles.documentLine, styles.lineMedium]} />

          <View style={styles.badge}>
            <Text style={styles.badgeText}>2023</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export default function Onboarding({ navigation }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const isLastStep = currentStep >= STEPS.length - 1;
  const currentStepData = STEPS[currentStep] || STEPS[STEPS.length - 1];

  const handleNext = () => {
    if (currentStep >= STEPS.length - 1) {
      navigation?.navigate?.('Formulaire');
      return;
    }

    setCurrentStep((step) => Math.min(step + 1, STEPS.length - 1));
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Illustration />

      <View style={styles.textBlock}>
        <Text style={styles.stepLabel}>
          Étape {Math.min(currentStep + 1, STEPS.length)} sur {STEPS.length}
        </Text>
        <Text style={styles.title}>{currentStepData.title}</Text>
        <Text style={styles.description}>
          {currentStepData.description}
        </Text>
      </View>

      <View style={styles.dots}>
        {STEPS.map((step, index) => (
          <View
            key={step.title}
            style={[styles.dot, index === currentStep && styles.activeDot]}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>
          {isLastStep ? 'Terminer' : 'Suivant'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 16,
  },


  illustration: {
    flex: 1,
    backgroundColor: COLORS.navy,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  documents: {
    width: 140,
    height: 160,
  },
  document: {
    position: 'absolute',
    width: 110,
    height: 138,
    borderRadius: 8,
  },
  documentBack: {
    left: 0,
    top: 22,
    backgroundColor: COLORS.darkBurgundy,
  },
  documentMiddle: {
    left: 15,
    top: 11,
    backgroundColor: COLORS.burgundy,
  },
  documentFront: {
    left: 30,
    top: 0,
    backgroundColor: COLORS.white,
    padding: 15,
  },
  documentTitle: {
    width: 65,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.navy,
    marginBottom: 11,
  },
  documentLine: {
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.line,
    marginBottom: 7,
  },
  lineLong: {
    width: 81,
  },
  lineShort: {
    width: 74,
  },
  lineMedium: {
    width: 78,
  },
  badge: {
    position: 'absolute',
    left: 15,
    bottom: 18,
    backgroundColor: COLORS.badge,
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.gold,
  },


  textBlock: {
    marginTop: 30,
    minHeight: 205,
  },
  stepLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.gold,
    marginBottom: 12,
  },
  title: {
    fontSize: 26,
    lineHeight: 31,
    fontWeight: '800',
    color: COLORS.title,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.description,
  },


  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.line,
  },
  activeDot: {
    width: 22,
    backgroundColor: COLORS.burgundy,
  },


  button: {
    height: 48,
    borderRadius: 13,
    backgroundColor: COLORS.burgundy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.white,
  },
});