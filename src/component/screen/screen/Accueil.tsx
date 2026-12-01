import React, { useState } from 'react';
import {
    Image,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Head_Component from '../composant/Head_Component';
import { Icone } from '../theme/Icone';
import { COLORS } from '../theme/theme';

type AccueilProps = {
    navigation?: {
        goBack?: () => void;
        navigate?: (screen: string, params?: any) => void;
    };
};

export default function Accueil({ navigation }: AccueilProps) {
    const [searchQuery, setSearchQuery] = useState('');

    // Valeurs initialisées à 0 comme demandé
    const [pairsDecouverts, setPairsDecouverts] = useState<number | string>(0);
    const [documentsAppareil, setDocumentsAppareil] = useState<number | string>(0);
    const [transfertsEnCours, setTransfertsEnCours] = useState<number | string>(0);
    const [syncStatus, setSyncStatus] = useState<number | string>(0);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.screenWrapper}>
                <ScrollView
                    style={styles.container}
                    contentContainerStyle={styles.contentContainer}
                    showsVerticalScrollIndicator={false}
                >
                    {/* EN-TÊTE PRINCIPAL */}
                    <View style={styles.header}>
                        {/* Bloc Gauche  */}
                        <View style={styles.brandContainer}>
                            <Image
                                source={require('../logo/image.png')}
                                style={styles.logo}
                                resizeMode="contain"
                            />
                            <View style={styles.titleContainer}>
                                <View style={styles.nameRow}>
                                    <Text style={styles.campusMeshText}>CampusMesh </Text>
                                    <Text style={styles.utmText}>UTM</Text>
                                </View>
                                <Text style={styles.subtitleText}>
                                    Le savoir circule entre nous.
                                </Text>
                            </View>
                        </View>

                        {/* Bloc notification */}
                        <Pressable
                            style={({ pressed }) => [
                                styles.notificationButton,
                                pressed && styles.pressedState,
                            ]}
                            onPress={() => navigation?.navigate?.('Notifications')}
                            accessibilityRole="button"
                            accessibilityLabel="Notifications"
                        >
                            <Icone
                                name="bell"
                                size={22}
                                color={COLORS.navy}
                            />
                        </Pressable>
                    </View>

                    {/* BANNIÈRE HORS LIGNE */}
                    <Pressable
                        style={({ pressed }) => [
                            styles.offlineBanner,
                            pressed && styles.pressedState,
                        ]}
                        onPress={() => navigation?.navigate?.('HorsLigne')}
                        accessibilityRole="button"
                        accessibilityLabel="Mode hors ligne, voir les documents locaux"
                    >
                        <View style={styles.offlineDot} />
                        <Text style={styles.offlineText}>
                            Hors ligne · documents locaux uniquement
                        </Text>
                        <Icone
                            name="chevron-forward"
                            size={18}
                            color={COLORS.offlineText}
                        />
                    </Pressable>

                    {/* ================= BARRE DE RECHERCHE ================= */}
                    <View style={styles.searchBar}>
                        <Icone
                            name="search"
                            size={20}
                            color={COLORS.searchPlaceholder}
                            style={styles.searchIcon}
                        />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Sujets, cours, discussions..."
                            placeholderTextColor={COLORS.searchPlaceholder}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            returnKeyType="search"
                        />
                    </View>

                    {/* ================= CARTE RÉSEAU COMMUNAUTAIRE ================= */}
                    <View style={styles.networkCard}>
                        {/* En-tête de la carte : Titre + Badge DÉMO */}
                        <View style={styles.networkHeader}>
                            <Text style={styles.networkTitle}>Réseau communautaire</Text>
                            <View style={styles.demoBadge}>
                                <Text style={styles.demoBadgeText}>DÉMO</Text>
                            </View>
                        </View>

                        {/* Grille 2x2 des statistiques */}
                        <View style={styles.statsGrid}>
                            {/* Stat 1 : Pairs découverts */}
                            <View style={styles.statBox}>
                                <Text style={styles.statNumber}>{pairsDecouverts}</Text>
                                <Text style={styles.statLabel}>Pairs découverts</Text>
                            </View>

                            {/* Stat 2 : Documents sur l'appareil */}
                            <View style={styles.statBox}>
                                <Text style={styles.statNumber}>{documentsAppareil}</Text>
                                <Text style={styles.statLabel}>Documents sur{'\n'}l'appareil</Text>
                            </View>

                            {/* Stat 3 : Transfert en cours */}
                            <View style={styles.statBox}>
                                <Text style={styles.statNumber}>{transfertsEnCours}</Text>
                                <Text style={styles.statLabel}>Transfert en cours</Text>
                            </View>

                            {/* Stat 4 : Synchronisation */}
                            <View style={styles.statBox}>
                                <Text style={styles.statNumber}>{syncStatus}</Text>
                                <Text style={styles.statLabel}>Synchronisation</Text>
                            </View>
                        </View>

                        {/* Texte d'avertissement / disclaimer */}
                        <Text style={styles.networkDisclaimer}>
                            Valeurs de démonstration, non issues d'un réseau réel. Elles seront remplacées par le service de découverte.
                        </Text>

                        {/* Bouton Voir les appareils proches */}
                        <TouchableOpacity
                            style={styles.nearbyButton}
                            activeOpacity={0.85}
                            onPress={() => navigation?.navigate?.('Network')}
                        >
                            <Text style={styles.nearbyButtonText}>
                                Voir les appareils proches
                            </Text>
                        </TouchableOpacity>
                    </View>
                    {/* ACCÈS RAPIDE */}
                    <View style={styles.quickAccessSection}>
                        <Text style={styles.quickAccessTitle}>Accès rapide</Text>
                        <View style={styles.quickAccessGrid}>
                            {/* 1. Anciens sujets */}
                            <TouchableOpacity
                                style={styles.quickAccessCard}
                                activeOpacity={0.85}
                                onPress={() => navigation?.navigate?.('AnciensSujets')}
                            >
                                <View style={styles.quickAccessIconBadge}>
                                    <Icone name="file-text" size={20} color={COLORS.primary} />
                                </View>
                                <Text style={styles.quickAccessLabel}>Anciens{'\n'}sujets</Text>
                            </TouchableOpacity>

                            {/* 2. Corrigés */}
                            <TouchableOpacity
                                style={styles.quickAccessCard}
                                activeOpacity={0.85}
                                onPress={() => navigation?.navigate?.('Corriges')}
                            >
                                <View style={styles.quickAccessIconBadge}>
                                    <Icone name="file-text" size={20} color={COLORS.primary} />
                                </View>
                                <Text style={styles.quickAccessLabel}>Corrigés</Text>
                            </TouchableOpacity>

                            {/* 3. Cours */}
                            <TouchableOpacity
                                style={styles.quickAccessCard}
                                activeOpacity={0.85}
                                onPress={() => navigation?.navigate?.('Cours')}
                            >
                                <View style={styles.quickAccessIconBadge}>
                                    <Icone name="file-text" size={20} color={COLORS.primary} />
                                </View>
                                <Text style={styles.quickAccessLabel}>Cours</Text>
                            </TouchableOpacity>

                            {/* 4. TD */}
                            <TouchableOpacity
                                style={styles.quickAccessCard}
                                activeOpacity={0.85}
                                onPress={() => navigation?.navigate?.('TD')}
                            >
                                <View style={styles.quickAccessIconBadge}>
                                    <Icone name="file-text" size={20} color={COLORS.primary} />
                                </View>
                                <Text style={styles.quickAccessLabel}>TD</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                    {/*  CONTENU DU CORPS */}
                    <View style={styles.bodyContent}>
                        <Text style={styles.sectionTitle}>Documents récents</Text>

                        {/* État vide avec icône de danger / avertissement */}
                        <View style={styles.emptyContainer}>
                            <View style={styles.dangerBadge}>
                                <Icone name="danger" size={32} color={COLORS.error} />
                            </View>
                            <Text style={styles.emptyTitle}>Aucun document récent</Text>
                            <Text style={styles.emptyText}>
                                Les ressources disponibles hors ligne apparaîtront ici dès leur ajout.
                            </Text>
                        </View>
                    </View>
                    {/*  discussion recent*/}
                    <View style={styles.bodyContent}>
                        <Text style={styles.sectionTitle}>discussion récentes</Text>

                        {/* État vide avec icône de danger / avertissement */}
                        <View style={styles.emptyContainer}>
                            <View style={styles.dangerBadge}>
                                <Icone name="message-circle" size={32} color={COLORS.error} />
                            </View>
                            <Text style={styles.emptyTitle}>Aucune discussion récente</Text>
                            <Text style={styles.emptyText}>
                                Les discussions disponibles apparaîtront ici dès leur ajout.
                            </Text>
                        </View>
                    </View>
                </ScrollView>

                <Head_Component currentTab="Accueil" navigation={navigation} />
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
        paddingHorizontal: 18,
        paddingTop: 12,
        paddingBottom: 24,
    },

    /* En-tête */
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    brandContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 12,
    },
    logo: {
        width: 48,
        height: 48,
        borderRadius: 14,
    },
    titleContainer: {
        marginLeft: 12,
        justifyContent: 'center',
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    campusMeshText: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.navy,
        letterSpacing: -0.3,
    },
    utmText: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.utmBurgundy,
        letterSpacing: -0.3,
    },
    subtitleText: {
        fontSize: 13,
        color: COLORS.muted,
        marginTop: 2,
        fontWeight: '400',
    },

    /* Bouton Notification */
    notificationButton: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.borderLight,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    pressedState: {
        opacity: 0.75,
        transform: [{ scale: 0.98 }],
    },

    /* Bannière Hors Ligne */
    offlineBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.offlineBg,
        borderRadius: 25,
        paddingVertical: 10,
        paddingHorizontal: 14,
        marginBottom: 14,
    },
    offlineDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.offlineDot,
        marginRight: 10,
    },
    offlineText: {
        flex: 1,
        fontSize: 13.5,
        fontWeight: '600',
        color: COLORS.offlineText,
    },

    /* Barre de recherche */
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.searchBg,
        borderRadius: 14,
        height: 48,
        paddingHorizontal: 14,
        marginBottom: 16,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: COLORS.navy,
        paddingVertical: 0,
    },

    /* ================= CARTE RÉSEAU COMMUNAUTAIRE ================= */
    networkCard: {
        backgroundColor: COLORS.networkCardBg,
        borderRadius: 20,
        padding: 16,
        marginBottom: 20,
    },
    networkHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },
    networkTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: COLORS.white,
    },
    demoBadge: {
        backgroundColor: COLORS.badgeDemoBg,
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    demoBadgeText: {
        fontSize: 11,
        fontWeight: '800',
        color: COLORS.badgeDemoText,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 10,
    },
    statBox: {
        width: '48.3%',
        backgroundColor: COLORS.statCardBg,
        borderRadius: 14,
        paddingVertical: 12,
        paddingHorizontal: 14,
        minHeight: 84,
        justifyContent: 'center',
    },
    statNumber: {
        fontSize: 24,
        fontWeight: '800',
        color: COLORS.white,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: COLORS.cardSubtext,
        lineHeight: 16,
    },
    networkDisclaimer: {
        fontSize: 12,
        lineHeight: 18,
        color: COLORS.cardSubtext,
        marginTop: 14,
        marginBottom: 14,
    },
    nearbyButton: {
        backgroundColor: COLORS.buttonYellow,
        borderRadius: 14,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    nearbyButtonText: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.navy,
    },

    /* ================= SECTION ACCÈS RAPIDE ================= */
    quickAccessSection: {
        marginBottom: 20,
    },
    quickAccessTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: COLORS.navy,
        marginBottom: 12,
        letterSpacing: -0.2,
    },
    quickAccessGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 8,
    },
    quickAccessCard: {
        flex: 1,
        backgroundColor: COLORS.card,
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 4,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: COLORS.borderLight,
        minHeight: 104,
    },
    quickAccessIconBadge: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: COLORS.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    quickAccessLabel: {
        fontSize: 12.5,
        fontWeight: '700',
        color: COLORS.navy,
        textAlign: 'center',
        lineHeight: 16,
    },

    /* Contenu du corps */
    bodyContent: {
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.navy,
        marginBottom: 8,
    },
    emptyContainer: {
        backgroundColor: COLORS.card,
        borderRadius: 18,
        paddingVertical: 26,
        paddingHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 6,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: COLORS.borderLight,
    },
    dangerBadge: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: COLORS.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.navy,
        marginBottom: 6,
    },
    emptyText: {
        fontSize: 13.5,
        color: COLORS.muted,
        textAlign: 'center',
        lineHeight: 19,
        maxWidth: 280,
    },
});
