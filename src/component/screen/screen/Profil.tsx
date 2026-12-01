import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Icone } from '../theme/Icone';
import { COLORS } from '../theme/theme';

export default function Profil() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Profil</Text>
        <View style={styles.card}>
          <Icone name="profile" size={32} color={COLORS.primary} />
          <Text style={styles.cardTitle}>Mon profil étudiant</Text>
          <Text style={styles.cardText}>
            Gérez vos informations académiques et vos préférences de partage.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 16,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    padding: 24,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.navy,
    marginTop: 12,
    marginBottom: 6,
  },
  cardText: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: 'center',
  },
});
