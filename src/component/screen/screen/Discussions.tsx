import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Icone } from '../theme/Icone';
import { COLORS } from '../theme/theme';

type DiscussionsProps = {
  navigation?: {
    goBack?: () => void;
    navigate?: (screen: string, params?: any) => void;
  };
};

export default function Discussions({ navigation }: DiscussionsProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            activeOpacity={0.85}
            onPress={() => navigation?.goBack?.()}
          >
            <Icone name="arrow-back" size={22} color={COLORS.navy} />
          </TouchableOpacity>
          <Text style={styles.title}>Discussions</Text>
        </View>

        <View style={styles.card}>
          <Icone name="chat" size={32} color={COLORS.primary} />
          <Text style={styles.cardTitle}>Aucune discussion</Text>
          <Text style={styles.cardText}>
            Vos échanges avec les étudiants de votre filière apparaîtront ici.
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    marginRight: 12,
    padding: 4,
    marginTop: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.navy,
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
