import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { pick, types, isErrorWithCode, errorCodes } from '@react-native-documents/picker';
import Head_Component from '../composant/Head_Component';
import { Icone } from '../theme/Icone';
import { COLORS } from '../theme/theme';

type BibliothequeProps = {
    navigation?: {
        goBack?: () => void;
        navigate?: (screen: string, params?: any) => void;
    };
};

const CATEGORIES = [
    'Tout',
    'Anciens sujets',
    'Corrigés',
    'Cours',
    'Travaux dirigés',
];

// Options de filtres
const FILTERS = [
    {
        id: 'filiere',
        name: 'Filière',
        options: ['GL', 'RT', 'EII', 'Réseaux & Sécurité', 'Bâtiment'],
    },
    {
        id: 'niveau',
        name: 'Niveau',
        options: ['Tous', 'L1', 'L2', 'L3', 'Master 1', 'Master 2'],
    },
    {
        id: 'matiere',
        name: 'Matière',
        options: ['Toutes', 'Informatique', 'Electronique', 'Mecanique'],
    },
    {
        id: 'annee',
        name: 'Année',
        options: ['Toutes', '2024', '2023', '2022', '2021', '2020'],
    },
];

export default function Bibliotheque({ navigation }: BibliothequeProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('Tout');
    const [sortOrder, setSortOrder] = useState<'Date' | 'Nom'>('Date');

    // Filtres sélectionnés
    const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({
        filiere: 'GL',
        niveau: '',
        matiere: '',
        annee: '',
    });

    // Filtre actuellement déplié en vertical (null si aucun)
    const [openFilterId, setOpenFilterId] = useState<string | null>(null);

    const toggleSort = () => {
        setSortOrder((prev) => (prev === 'Date' ? 'Nom' : 'Date'));
    };

    // Fonction pour ouvrir les documents du téléphone et enregistrer dans AsyncStorage
    const document = async () => {
        try {
            const results = await pick({
                type: [types.allFiles],
            });

            // Récupérer le premier document sélectionné
            const res = results[0];
            if (!res) return;

            const newDoc = {
                id: Date.now().toString(),
                name: res.name ?? 'Document sans titre',
                uri: res.uri,
                type: res.type ?? 'application/octet-stream',
                size: res.size ?? 0,
                createdAt: new Date().toISOString(),
            };

            // Récupérer les documents existants de manière sécurisée
            let storedDocs: typeof newDoc[] = [];
            try {
                const existingData = await AsyncStorage.getItem('@local_documents');
                storedDocs = existingData ? JSON.parse(existingData) : [];
            } catch {
                storedDocs = [];
            }

            // Ajouter le nouveau document et sauvegarder
            const updatedDocs = [newDoc, ...storedDocs];
            await AsyncStorage.setItem('@local_documents', JSON.stringify(updatedDocs));

            Alert.alert(
                'Document enregistre',
                `"${newDoc.name}" a bien ete enregistre dans le stockage local !`
            );

        } catch (err: unknown) {
            // Vérifier si l'utilisateur a annulé
            if (isErrorWithCode(err) && err.code === errorCodes.OPERATION_CANCELED) {
                Alert.alert("Operation annulee", "Vous avez annule la selection du document");
            } else {
                console.error('Erreur lors de la selection du document :', err);
                Alert.alert('Erreur', "Impossible de charger le document depuis l'appareil.");
            }
        }
    };

    const currentOpenFilter = FILTERS.find((f) => f.id === openFilterId);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.screenWrapper}>
                <ScrollView
                    style={styles.container}
                    contentContainerStyle={styles.contentContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {/* EN-TÊTE  */}
                    <View style={styles.headerRow}>
                        <Text style={styles.headerTitle}>Bibliothèque</Text>
                        <TouchableOpacity
                            style={styles.downloadButton}
                            activeOpacity={0.85}
                            onPress={() => navigation?.navigate?.('HorsLigne')}
                        >
                            <Text style={styles.downloadIcon}>↓ </Text>
                            <Text style={styles.downloadText}>Mes téléchargements</Text>
                        </TouchableOpacity>
                    </View>

                    {/* BARRE DE RECHERCHE  */}
                    <View style={styles.searchBar}>
                        <Icone
                            name="search"
                            size={18}
                            color="#8E95A5"
                            style={styles.searchIcon}
                        />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Titre, matière, année..."
                            placeholderTextColor="#8E95A5"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            returnKeyType="search"
                        />
                    </View>

                    {/* FILTRES BOUTONS HORIZONTAUX */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.filtersScroll}
                    >
                        {FILTERS.map((filter) => {
                            const selectedValue = selectedFilters[filter.id];
                            const isOpen = openFilterId === filter.id;
                            const labelText = selectedValue
                                ? `${filter.name} : ${selectedValue}`
                                : filter.name;

                            return (
                                <TouchableOpacity
                                    key={filter.id}
                                    style={[
                                        styles.filterChip,
                                        isOpen && styles.filterChipOpen,
                                        !!selectedValue && styles.filterChipSelected,
                                    ]}
                                    activeOpacity={0.85}
                                    onPress={() =>
                                        setOpenFilterId(isOpen ? null : filter.id)
                                    }
                                >
                                    <Text
                                        style={[
                                            styles.filterChipText,
                                            (isOpen || !!selectedValue) &&
                                            styles.filterChipTextActive,
                                        ]}
                                    >
                                        {labelText}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.filterChipArrow,
                                            isOpen && styles.filterChipArrowOpen,
                                        ]}
                                    >
                                        {isOpen ? ' ▴' : ' ▾'}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>

                    {/* LISTE VERTICALE DES OPTIONS DÉPLIÉE */}
                    {currentOpenFilter && (
                        <View style={styles.verticalDropdownCard}>
                            <View style={styles.verticalDropdownHeader}>
                                <Text style={styles.verticalDropdownTitle}>
                                    Choisir : {currentOpenFilter.name}
                                </Text>
                                <TouchableOpacity
                                    onPress={() => setOpenFilterId(null)}
                                    activeOpacity={0.85}
                                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                                >
                                    <Text style={styles.verticalDropdownClose}>✕</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.verticalOptionsList}>
                                {currentOpenFilter.options.map((option) => {
                                    const isSelected =
                                        selectedFilters[currentOpenFilter.id] === option;
                                    return (
                                        <TouchableOpacity
                                            key={option}
                                            style={[
                                                styles.verticalOptionItem,
                                                isSelected &&
                                                styles.verticalOptionItemSelected,
                                            ]}
                                            activeOpacity={0.85}
                                            onPress={() => {
                                                setSelectedFilters((prev) => ({
                                                    ...prev,
                                                    [currentOpenFilter.id]:
                                                        option === 'Tous' ||
                                                            option === 'Toutes'
                                                            ? ''
                                                            : option,
                                                }));
                                                setOpenFilterId(null);
                                            }}
                                        >
                                            <Text
                                                style={[
                                                    styles.verticalOptionText,
                                                    isSelected &&
                                                    styles.verticalOptionTextSelected,
                                                ]}
                                            >
                                                {option}
                                            </Text>
                                            {isSelected && (
                                                <Text style={styles.verticalOptionCheck}>
                                                    ✓
                                                </Text>
                                            )}
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        </View>
                    )}

                    {/* ONGLETS DE CATÉGORIES */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.categoriesScroll}
                    >
                        {CATEGORIES.map((category) => {
                            const isActive = activeCategory === category;
                            return (
                                <TouchableOpacity
                                    key={category}
                                    style={[
                                        styles.categoryTab,
                                        isActive && styles.categoryTabActive,
                                    ]}
                                    activeOpacity={0.85}
                                    onPress={() => setActiveCategory(category)}
                                >
                                    <Text
                                        style={[
                                            styles.categoryTabText,
                                            isActive && styles.categoryTabTextActive,
                                        ]}
                                    >
                                        {category}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>

                    {/* SOUS-TITRE CHARGEMENT ET TRI */}
                    <View style={styles.statusRow}>
                        <Text style={styles.loadingText}>Chargement...</Text>
                        <TouchableOpacity
                            style={styles.sortButton}
                            activeOpacity={0.85}
                            onPress={toggleSort}
                        >
                            <Text style={styles.sortText}>⇅ Tri : {sortOrder}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Espace inférieur */}
                    <View style={{ height: 60 }} />
                </ScrollView>

                {/* BOUTON FLOTTANT (FAB) */}
                <TouchableOpacity
                    style={styles.fabButton}
                    activeOpacity={0.85}
                    onPress={document}
                >
                    <Text style={styles.fabPlus}>+ </Text>
                    <Text style={styles.fabText}>Publier un document</Text>
                </TouchableOpacity>

                {/* BARRE DE NAVIGATION INFÉRIEURE */}
                <Head_Component currentTab="Documents" navigation={navigation} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
        marginTop: 40,
    },
    screenWrapper: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    contentContainer: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 20,
    },

    /* En-tête */
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: '800',
        color: COLORS.navy,
        letterSpacing: -0.4,
    },
    downloadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
    },
    downloadIcon: {
        fontSize: 15,
        fontWeight: '800',
        color: COLORS.primary,
    },
    downloadText: {
        fontSize: 13.5,
        fontWeight: '700',
        color: COLORS.primary,
    },

    /* Barre de recherche */
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.searchBg,
        borderRadius: 14,
        height: 46,
        paddingHorizontal: 14,
        marginBottom: 14,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 14.5,
        color: COLORS.navy,
        paddingVertical: 0,
    },

    /* Filtres déroulants */
    filtersScroll: {
        flexDirection: 'row',
        gap: 8,
        paddingBottom: 10,
    },
    filterChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.card,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        paddingHorizontal: 12,
        paddingVertical: 7,
    },
    filterChipOpen: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.primaryLight,
    },
    filterChipSelected: {
        borderColor: COLORS.primary,
    },
    filterChipText: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.navy,
    },
    filterChipTextActive: {
        color: COLORS.primary,
        fontWeight: '700',
    },
    filterChipArrow: {
        fontSize: 11,
        color: COLORS.navy,
        fontWeight: '700',
    },
    filterChipArrowOpen: {
        color: COLORS.primary,
    },

    /* Liste déroulante verticale */
    verticalDropdownCard: {
        backgroundColor: COLORS.card,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.borderLight,
        padding: 14,
        marginBottom: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
    },
    verticalDropdownHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderLight,
    },
    verticalDropdownTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.navy,
    },
    verticalDropdownClose: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.muted,
        paddingHorizontal: 4,
    },
    verticalOptionsList: {
        gap: 4,
    },
    verticalOptionItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 10,
    },
    verticalOptionItemSelected: {
        backgroundColor: COLORS.primaryLight,
    },
    verticalOptionText: {
        fontSize: 14,
        color: COLORS.navy,
        fontWeight: '500',
    },
    verticalOptionTextSelected: {
        color: COLORS.primary,
        fontWeight: '700',
    },
    verticalOptionCheck: {
        fontSize: 14,
        color: COLORS.primary,
        fontWeight: '700',
    },

    /* Onglets de catégories */
    categoriesScroll: {
        flexDirection: 'row',
        gap: 18,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.borderLight,
        marginBottom: 14,
    },
    categoryTab: {
        paddingVertical: 8,
        paddingHorizontal: 2,
    },
    categoryTabActive: {
        borderBottomWidth: 2.5,
        borderBottomColor: COLORS.primary,
    },
    categoryTabText: {
        fontSize: 14.5,
        fontWeight: '600',
        color: COLORS.muted,
    },
    categoryTabTextActive: {
        color: COLORS.navy,
        fontWeight: '800',
    },

    /* Sous-titre Chargement et Tri */
    statusRow: {
        marginTop: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },
    loadingText: {
        fontSize: 13,
        color: '#8E95A5',
        fontWeight: '500',
    },
    sortButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    sortText: {
        fontSize: 13,
        fontWeight: '700',
        color: COLORS.primary,
    },

    /* Bouton Flottant (FAB) */
    fabButton: {
        position: 'absolute',
        bottom: 74,
        right: 16,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        borderRadius: 24,
        paddingHorizontal: 18,
        paddingVertical: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.25,
        shadowRadius: 5,
        elevation: 6,
        zIndex: 10,
    },
    fabPlus: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '700',
    },
    fabText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: '700',
    },
});
