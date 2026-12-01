import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Icone } from '../theme/Icone';
import { COLORS } from '../theme/theme';

type DocumentProps = {
  navigation?: {
    goBack?: () => void;
    navigate?: (screen: string, params?: any) => void;
  };
};

type TabOption = 'Envoyer' | 'Recevoir' | 'Historique';

const TABS: TabOption[] = ['Envoyer', 'Recevoir', 'Historique'];

export default function Document({ navigation }: DocumentProps) {
  const [activeTab, setActiveTab] = useState<TabOption>('Envoyer');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* En-tête */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.85}
            onPress={() => navigation?.goBack?.()}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Icone name="arrow-back" size={22} color={COLORS.navy} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Partage à proximité</Text>
        </View>

        {/* Barre d'onglets : Envoyer | Recevoir | Historique */}
        <View style={styles.tabBar}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabItem, isActive && styles.tabItemActive]}
                activeOpacity={0.85}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Contenu de l'onglet actif */}
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {activeTab === 'Envoyer' && (
            <View style={styles.emptyCard}>
              <Icone name="document" size={32} color={COLORS.primary} />
              <Text style={styles.emptyTitle}>Envoyer un document</Text>
              <Text style={styles.emptyDescription}>
                Sélectionnez un document depuis votre bibliothèque pour le partager avec un appareil proche.
              </Text>
              <TouchableOpacity
                style={styles.actionButton}
                activeOpacity={0.85}
                onPress={() => navigation?.navigate?.('Bibliotheque')}
              >
                <Text style={styles.actionButtonText}>Choisir un document</Text>
              </TouchableOpacity>
            </View>
          )}

          {activeTab === 'Recevoir' && (
            <View style={styles.emptyCard}>
              <Icone name="network" size={32} color={COLORS.primary} />
              <Text style={styles.emptyTitle}>En attente de réception</Text>
              <Text style={styles.emptyDescription}>
                Votre appareil est visible par les camarades à proximité pour recevoir des documents.
              </Text>
            </View>
          )}

          {activeTab === 'Historique' && (
            <View style={styles.emptyCard}>
              <Icone name="alert-circle" size={32} color={COLORS.muted} />
              <Text style={styles.emptyTitle}>Aucun transfert récent</Text>
              <Text style={styles.emptyDescription}>
                Vos envois et réceptions effectués à proximité apparaîtront ici.
              </Text>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.navy,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 2.5,
    borderBottomColor: 'transparent',
  },
  tabItemActive: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.muted,
  },
  tabTextActive: {
    color: COLORS.navy,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    padding: 24,
    alignItems: 'center',
    marginTop: 12,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.navy,
    marginTop: 12,
    marginBottom: 6,
  },
  emptyDescription: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 20,
  },
  actionButton: {
    marginTop: 18,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  actionButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
});
