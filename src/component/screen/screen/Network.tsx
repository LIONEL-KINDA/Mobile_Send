import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Icone } from '../theme/Icone';
import { COLORS } from '../theme/theme';

export default function Network() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Réseau</Text>
        <View style={styles.card}>
          <Icone name="network" size={32} color={COLORS.primary} />
          <Text style={styles.cardTitle}>Appareils à proximité</Text>
          <Text style={styles.cardText}>
            Recherchez et connectez-vous aux appareils CampusMesh autour de vous.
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
