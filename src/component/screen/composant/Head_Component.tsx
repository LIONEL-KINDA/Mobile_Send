import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Icone } from '../theme/Icone';
import { COLORS } from '../theme/theme';

export type TabKey = 'Accueil' | 'Documents' | 'Discussions' | 'Réseau' | 'Profil';

interface TabItem {
  key: TabKey;
  label: string;
  icon: 'home' | 'document' | 'chat' | 'network' | 'profile';
}

const TABS: TabItem[] = [
  { key: 'Accueil', label: 'Accueil', icon: 'home' },
  { key: 'Documents', label: 'Documents', icon: 'document' },
  { key: 'Discussions', label: 'Discussions', icon: 'chat' },
  { key: 'Réseau', label: 'Réseau', icon: 'network' },
  { key: 'Profil', label: 'Profil', icon: 'profile' },
];

interface HeadComponentProps {
  currentTab?: TabKey;
  navigation?: any;
}

export default function Head_Component({ currentTab, navigation: customNav }: HeadComponentProps) {
  const defaultNav = useNavigation<any>();
  const navigation = customNav || defaultNav;

  const [localActiveTab, setLocalActiveTab] = useState<TabKey>(currentTab || 'Accueil');
  const activeTab = currentTab || localActiveTab;

  const handleTabPress = (tabKey: TabKey) => {
    setLocalActiveTab(tabKey);

    if (tabKey === 'Documents') {
      navigation?.navigate?.('Bibliotheque');
    } else if (tabKey === 'Accueil') {
      navigation?.navigate?.('Accueil');
    } else if (tabKey === 'Discussions') {
      navigation?.navigate?.('Discussions');
    } else if (tabKey === 'Réseau') {
      navigation?.navigate?.('Network');
    } else if (tabKey === 'Profil') {
      navigation?.navigate?.('Profile');
    }
  };

  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        const color = isActive ? COLORS.primary : COLORS.muted;

        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.tabButton}
            activeOpacity={0.85}
            onPress={() => handleTabPress(tab.key)}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
          >
            <View style={styles.iconWrapper}>
              <Icone name={tab.icon} size={24} color={color} />
            </View>
            <Text
              style={[
                styles.tabLabel,
                { color },
                isActive && styles.activeTabLabel,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export { Head_Component };

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: 10,
    paddingBottom: 14,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: 4,
  },
  iconWrapper: {
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  activeTabLabel: {
    fontWeight: '700',
  },
});
