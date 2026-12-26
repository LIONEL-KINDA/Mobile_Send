import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Icone } from '../theme/Icone';
import { COLORS } from '../theme/theme';

type ProfilProps = {
  navigation?: {
    goBack?: () => void;
  };
};

type VisibilityOption = 'Tous' | 'Communautés' | 'Personne';

const VISIBILITY_OPTIONS: VisibilityOption[] = [
  'Tous',
  'Communautés',
  'Personne',
];

const VISIBILITY_DESCRIPTIONS: Record<VisibilityOption, string> = {
  Tous: 'Tout le monde sur le réseau peut voir ta filière et tes contributions.',
  Communautés:
    'Seuls les membres de tes communautés voient ta filière et tes contributions.',
  Personne:
    'Personne ne peut voir ta filière ni tes contributions.',
};

export default function Profil({ navigation }: ProfilProps) {
  const [redistributeVerified, setRedistributeVerified] = useState(true);
  const [wifiOnly, setWifiOnly] = useState(true);
  const [visibleNearby, setVisibleNearby] = useState(true);
  const [visibility, setVisibility] = useState<VisibilityOption>('Communautés');

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête blanc : bouton retour + profil + stats */}
        <View style={styles.topSection}>
          <View style={styles.topBar}>
            <TouchableOpacity
              onPress={() => navigation?.goBack?.()}
              style={styles.backButton}
              activeOpacity={0.7}
              accessibilityLabel="Retour"
            >
              <Icone name="arrow-back" size={22} color={COLORS.navy} />
            </TouchableOpacity>
          </View>

          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>K</Text>
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.username}>Lionel_56</Text>
              <Text style={styles.academicInfo}>Génie logiciel · Licence 3</Text>
            </View>

            <TouchableOpacity style={styles.editButton} activeOpacity={0.75}>
              <Text style={styles.editButtonText}>Modifier</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.contributionsHeader}>
            <Text style={styles.contributionsTitle}>Mes contributions</Text>
            <View style={styles.demoBadge}>
              <Text style={styles.demoBadgeText}>DÉMO</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>6</Text>
              <Text style={styles.statLabel}>Documents{'\n'}publiés</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>23</Text>
              <Text style={styles.statLabel}>Contributions</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>41</Text>
              <Text style={styles.statLabel}>Fichiers relayés</Text>
            </View>
          </View>
        </View>

        {/* Section PARTAGE */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PARTAGE</Text>

          <View style={styles.card}>
            <View style={[styles.settingRow, styles.settingRowBorder]}>
              <View style={styles.settingTextWrap}>
                <Text style={styles.settingTitle}>
                  Redistribuer mes fichiers vérifiés
                </Text>
                <Text style={styles.settingSubtitle}>
                  Les pairs proches peuvent télécharger depuis ton appareil.
                </Text>
              </View>
              <Switch
                value={redistributeVerified}
                onValueChange={setRedistributeVerified}
                trackColor={{ false: '#D6D0C9', true: '#C8961E' }}
                thumbColor={COLORS.white}
                ios_backgroundColor="#D6D0C9"
              />
            </View>

            <View style={[styles.settingRow, styles.settingRowBorder]}>
              <View style={styles.settingTextWrap}>
                <Text style={styles.settingTitle}>Uniquement en Wi-Fi</Text>
                <Text style={styles.settingSubtitle}>
                  Ne jamais utiliser les données mobiles pour partager.
                </Text>
              </View>
              <Switch
                value={wifiOnly}
                onValueChange={setWifiOnly}
                trackColor={{ false: '#D6D0C9', true: '#C8961E' }}
                thumbColor={COLORS.white}
                ios_backgroundColor="#D6D0C9"
              />
            </View>

            <View style={styles.settingRow}>
              <View style={styles.settingTextWrap}>
                <Text style={styles.settingTitle}>
                  Être visible des appareils proches
                </Text>
                <Text style={styles.settingSubtitle}>
                  Ton pseudonyme apparaît dans la découverte réseau.
                </Text>
              </View>
              <Switch
                value={visibleNearby}
                onValueChange={setVisibleNearby}
                trackColor={{ false: '#D6D0C9', true: '#C8961E' }}
                thumbColor={COLORS.white}
                ios_backgroundColor="#D6D0C9"
              />
            </View>
          </View>
        </View>

        {/* Section CONFIDENTIALITÉ */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>CONFIDENTIALITÉ</Text>

          <View style={styles.privacyCard}>
            <Text style={styles.privacyTitle}>Qui peut voir mon profil</Text>

            <View style={styles.segmentedControl}>
              {VISIBILITY_OPTIONS.map((option) => {
                const isSelected = visibility === option;
                return (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.segmentButton,
                      isSelected && styles.segmentButtonActive,
                    ]}
                    onPress={() => setVisibility(option)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        isSelected && styles.segmentTextActive,
                      ]}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.privacyHelper}>
              {VISIBILITY_DESCRIPTIONS[visibility]}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  topSection: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.white,
  },
  profileInfo: {
    flex: 1,
  },
  username: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 2,
  },
  academicInfo: {
    fontSize: 13.5,
    color: COLORS.muted,
  },
  editButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  editButtonText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.primary,
  },
  contributionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  contributionsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.navy,
  },
  demoBadge: {
    backgroundColor: COLORS.badgeDemoBg,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  demoBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.badgeDemoText,
    letterSpacing: 0.4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12.5,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 17,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 22,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.muted,
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 12,
  },
  settingRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  settingTextWrap: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 3,
  },
  settingSubtitle: {
    fontSize: 12.5,
    color: COLORS.muted,
    lineHeight: 18,
  },
  privacyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    padding: 16,
  },
  privacyTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 12,
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceSoft,
    borderRadius: 12,
    padding: 4,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentButtonActive: {
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  segmentText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.muted,
  },
  segmentTextActive: {
    color: COLORS.navy,
    fontWeight: '700',
  },
  privacyHelper: {
    fontSize: 12.5,
    color: COLORS.muted,
    lineHeight: 18,
    marginTop: 12,
  },
});
