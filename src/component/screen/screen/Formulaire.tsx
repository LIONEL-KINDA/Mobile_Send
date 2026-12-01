import React, { useState } from 'react';
import { FlatList, Modal, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View, } from 'react-native';
import { Icone, Ionicons } from '../theme/Icone';

type FormulaireProps = {
  navigation?: {
    goBack?: () => void;
    navigate?: (screen: string, params?: any) => void;
  };
};

const COLORS = {
  background: '#FAF8F5',
  cardBg: '#FFFFFF',
  navy: '#1B2336',
  muted: '#5B6478',
  border: '#E2E8F0',
  burgundy: '#8E2442',
  burgundyLight: '#FAF0F2',
  error: '#BD2849',
  buttonDisabled: '#C5D0DC',
  buttonDisabledText: '#39465E',
  white: '#FFFFFF',
};

const FILIERES = [
  'Génie logiciel',
  'Réseaux & Télécommunications',
  'Intelligence Artificielle',
  'Cybersécurité',
  'Systèmes d’Information',
  'Mathématiques & Informatique',
];

const NIVEAUX = ['L1', 'L2', 'L3', 'M1', 'M2'];

const CENTRES_INTERET = [
  'Algorithmique',
  'Bases de données',
  'Intelligence artificielle',
  'Réseaux',
  'Mathématiques',
  'Développement mobile',
  'Sécurité',
  'Cloud & DevOps',
  'Web & Design',
];

export default function Formulaire({ navigation }: FormulaireProps) {
  // Initialisé avec les données de la maquette pour reproduire exactement la vue
  const [pseudo, setPseudo] = useState('');
  const [filiere, setFiliere] = useState('Génie logiciel');
  const [niveau, setNiveau] = useState('L3');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Algorithmique',
    'Bases de données',
  ]);
  const [isFiliereModalVisible, setIsFiliereModalVisible] = useState(false);

  // Validation du pseudonyme : 3 à 20 caractères sans espace ni accent
  const validatePseudo = (value: string) => {
    const regex = /^[a-zA-Z0-9_-]{3,20}$/;
    return regex.test(value);
  };

  const isPseudoValid = validatePseudo(pseudo);
  const showError = pseudo.length > 0 && !isPseudoValid;

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((item) => item !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleContinue = () => {
    if (!isPseudoValid) return;
    navigation?.navigate?.('Accueil');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* En-tête : Flèche retour & progression */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation?.goBack?.()}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="arrow-back" size={22} color={COLORS.navy} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Configuration · 1 minute</Text>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Titre & Description */}
          <Text style={styles.title}>Crée ton identité de{'\n'}campus</Text>
          <Text style={styles.description}>
            Ton pseudonyme est public. Il n'a pas besoin de correspondre à ton nom réel.
          </Text>

          {/* Champ 1 : Pseudonyme */}
          <View style={styles.section}>
            <Text style={styles.label}>Pseudonyme</Text>
            <View
              style={[
                styles.inputWrapper,
                showError && styles.inputWrapperError,
              ]}
            >
              <TextInput
                style={styles.input}
                value={pseudo}
                onChangeText={setPseudo}
                placeholder="Ex: baobab"
                placeholderTextColor="#94A3B8"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
            {showError && (
              <Text style={styles.errorText}>
                Utilise 3 à 20 caractères sans espace ni accent
              </Text>
            )}
          </View>

          {/* Champ 2 : Filière */}
          <View style={styles.section}>
            <Text style={styles.label}>Filière</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setIsFiliereModalVisible(true)}
              activeOpacity={0.8}
            >
              <Text style={styles.dropdownText}>{filiere}</Text>
              <Text style={styles.dropdownArrow}>⌄</Text>
            </TouchableOpacity>
          </View>

          {/* Champ 3 : Niveau d'étude */}
          <View style={styles.section}>
            <Text style={styles.label}>Niveau d'étude</Text>
            <View style={styles.levelsRow}>
              {NIVEAUX.map((item) => {
                const isSelected = item === niveau;
                return (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.levelCard,
                      isSelected && styles.levelCardSelected,
                    ]}
                    onPress={() => setNiveau(item)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.levelCardText,
                        isSelected && styles.levelCardTextSelected,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Champ 4 : Centres d'intérêt */}
          <View style={styles.section}>
            <Text style={styles.label}>
              Centres d'intérêt{' '}
              <Text style={styles.labelOptional}>(facultatif)</Text>
            </Text>
            <View style={styles.tagsContainer}>
              {CENTRES_INTERET.map((interest) => {
                const isSelected = selectedInterests.includes(interest);
                return (
                  <TouchableOpacity
                    key={interest}
                    style={[
                      styles.tag,
                      isSelected && styles.tagSelected,
                    ]}
                    onPress={() => toggleInterest(interest)}
                    activeOpacity={0.7}
                  >
                    {isSelected && <Text style={styles.tagCheck}>✓ </Text>}
                    <Text
                      style={[
                        styles.tagText,
                        isSelected && styles.tagTextSelected,
                      ]}
                    >
                      {interest}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Espacement bas pour le scroll */}
          <View style={{ height: 90 }} />
        </ScrollView>

        {/* Bouton d'action fixe en bas */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={[
              styles.actionButton,
              !isPseudoValid && styles.actionButtonDisabled,
            ]}
            onPress={handleContinue}
            disabled={!isPseudoValid}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.actionButtonText,
                !isPseudoValid && styles.actionButtonTextDisabled,
              ]}
            >
              {isPseudoValid
                ? 'Continuer'
                : 'Choisis un pseudonyme pour continuer'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Modal de sélection de Filière */}
        <Modal
          visible={isFiliereModalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setIsFiliereModalVisible(false)}
        >
          <TouchableWithoutFeedback onPress={() => setIsFiliereModalVisible(false)}>
            <View style={styles.modalOverlay}>
              <TouchableWithoutFeedback>
                <View style={styles.modalContent}>
                  <Text style={styles.modalTitle}>Sélectionne ta filière</Text>
                  <FlatList
                    data={FILIERES}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.modalOption,
                          item === filiere && styles.modalOptionSelected,
                        ]}
                        onPress={() => {
                          setFiliere(item);
                          setIsFiliereModalVisible(false);
                        }}
                      >
                        <Text
                          style={[
                            styles.modalOptionText,
                            item === filiere && styles.modalOptionTextSelected,
                          ]}
                        >
                          {item}
                        </Text>
                        {item === filiere && (
                          <Text style={styles.modalOptionCheck}>✓</Text>
                        )}
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    marginTop: 32,
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  backButton: {
    marginTop: 12,
    marginRight: 12,
    padding: 4,
  },
  backArrow: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.navy,
  },
  headerTitle: {
    alignSelf: 'flex-end',
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.muted,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.muted,
    marginBottom: 24,
  },
  section: {
    marginBottom: 22,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 8,
  },
  labelOptional: {
    fontSize: 14,
    fontWeight: '400',
    color: COLORS.muted,
  },
  inputWrapper: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
    height: 52,
    justifyContent: 'center',
  },
  inputWrapperError: {
    borderColor: COLORS.error,
  },
  input: {
    fontSize: 16,
    color: COLORS.navy,
    paddingVertical: 0,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.error,
    marginTop: 6,
    fontWeight: '500',
  },
  dropdown: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 52,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 15,
    color: COLORS.navy,
    fontWeight: '500',
  },
  dropdownArrow: {
    fontSize: 16,
    color: COLORS.navy,
    fontWeight: '600',
  },
  levelsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  levelCard: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelCardSelected: {
    borderColor: COLORS.burgundy,
    backgroundColor: COLORS.burgundyLight,
  },
  levelCardText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.navy,
  },
  levelCardTextSelected: {
    color: COLORS.burgundy,
    fontWeight: '700',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 9,
    paddingHorizontal: 14,
  },
  tagSelected: {
    borderColor: COLORS.burgundy,
    backgroundColor: COLORS.burgundyLight,
  },
  tagCheck: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.burgundy,
  },
  tagText: {
    fontSize: 14,
    color: COLORS.navy,
    fontWeight: '500',
  },
  tagTextSelected: {
    color: COLORS.burgundy,
    fontWeight: '600',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0EBE6',
  },
  actionButton: {
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.burgundy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonDisabled: {
    backgroundColor: COLORS.buttonDisabled,
  },
  actionButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.white,
  },
  actionButtonTextDisabled: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.buttonDisabledText,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalContent: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 20,
    padding: 20,
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 16,
    textAlign: 'center',
  },
  modalOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  modalOptionSelected: {
    backgroundColor: COLORS.burgundyLight,
  },
  modalOptionText: {
    fontSize: 15,
    color: COLORS.navy,
    fontWeight: '500',
  },
  modalOptionTextSelected: {
    color: COLORS.burgundy,
    fontWeight: '700',
  },
  modalOptionCheck: {
    fontSize: 16,
    color: COLORS.burgundy,
    fontWeight: '700',
  },
});

