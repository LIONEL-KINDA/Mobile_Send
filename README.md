# CampusMesh UTM (`SEND`)

> **« Le savoir circule entre nous. »**

Application mobile **React Native** (TypeScript) dédiée au partage et à la consultation de ressources académiques entre étudiants (anciens sujets, corrigés, cours, TD), avec stockage local hors ligne et découverte d'appareils à proximité via **Bluetooth Low Energy (BLE)**.

---

## Stack technique

- **Framework** : React Native `0.88.1` (React `19.3.0`)
- **Langage** : TypeScript (`^6.0.3`)
- **Navigation** : `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`
- **Stockage local** : `@react-native-async-storage/async-storage`
- **Sélection de fichiers** : `@react-native-documents/picker`
- **Bluetooth Low Energy (BLE)** : `react-native-ble-plx`
- **UI & Zones sûres** : `react-native-safe-area-context`, `react-native-screens`, système d'icônes natif personnalisé (`Icone.tsx`) et palette centralisée (`theme.ts`)
- **Gestionnaire de paquets** : Yarn `3.6.4` (Node.js `>= 22.11.0`)

---

## Structure du projet

```text
SEND/
├── App.tsx                                      # Point d'entrée (SafeAreaProvider + RootNavigation)
├── package.json
├── android/
│   ├── build.gradle                             # Configuration Gradle (minSdk 24, compileSdk 37, targetSdk 36)
│   └── app/src/main/AndroidManifest.xml         # Permissions Internet & Bluetooth (Android < 12 et >= 12)
└── src/component/screen/
    ├── Onbroarding.tsx                          # Écran d'accueil / présentation en 3 étapes
    ├── composant/
    │   └── Head_Component.tsx                   # Barre de navigation inférieure personnalisée
    ├── logo/
    │   └── image.png                            # Logo CampusMesh UTM
    ├── navigation/
    │   ├── ROOTNAVIGATION.tsx                   # Stack Navigator principal (route initiale : Onboarding)
    │   └── BottomTabNavigation.tsx              # Tab Navigator (Discussions, Profil, Réseau, Document)
    ├── screen/
    │   ├── Formulaire.tsx                       # Configuration du profil étudiant (pseudonyme, filière, niveau, intérêts)
    │   ├── Accueil.tsx                          # Tableau de bord (statistiques réseau, accès rapide, état hors ligne)
    │   ├── Bibliotheque.tsx                     # Bibliothèque (recherche, filtres verticaux, catégories, import local)
    │   ├── Document.tsx                         # Partage à proximité (Envoyer, Recevoir, Historique)
    │   ├── Network.tsx                          # Scanner BLE des appareils à proximité (react-native-ble-plx)
    │   ├── Discussions.tsx                      # Échanges entre étudiants
    │   ├── Profil.tsx                           # Profil étudiant
    │   ├── AnciensSujets.tsx                    # Catégorie Anciens sujets
    │   ├── Corriges.tsx                         # Catégorie Corrigés
    │   ├── Cours.tsx                            # Catégorie Cours
    │   ├── TD.tsx                               # Catégorie Travaux dirigés
    │   ├── HorsLigne.tsx                        # Documents enregistrés / hors ligne
    │   ├── Notifications.tsx                    # Notifications
    │   └── Telechargement.tsx                   # Téléchargements
    └── theme/
        ├── theme.ts                             # Palette de couleurs centralisée (COLORS)
        └── Icone.tsx                            # Composant d'icônes natif (exporte aussi Ionicons)
```

---

## Fonctionnalités implémentées

1. **Onboarding (`Onbroarding.tsx`)**
   - Parcours d'introduction en 3 étapes avec navigation vers la configuration du profil (`Formulaire`).
2. **Configuration du profil (`Formulaire.tsx`)**
   - Saisie et validation du pseudonyme (`3` à `20` caractères alphanumériques, `-` ou `_`).
   - Sélection de la filière, du niveau d'étude (`L1` à `M2`) et des centres d'intérêt.
3. **Accueil (`Accueil.tsx`)**
   - Carte **Réseau communautaire** affichant les compteurs (`Pairs découverts`, `Documents sur l'appareil`, `Transfert en cours`, `Synchronisation`) et un bouton de redirection vers le scanner BLE (`Network`).
   - Grille **Accès rapide** vers `AnciensSujets`, `Corriges`, `Cours` et `TD`.
   - Navigation vers `Notifications` et `HorsLigne`.
4. **Bibliothèque (`Bibliotheque.tsx`)**
   - Barre de recherche, filtres déroulants verticaux (`Filière`, `Niveau`, `Matière`, `Année`), onglets de catégories et tri (`Date` / `Nom`).
   - Bouton flottant **Publier un document** ouvrant le sélecteur de fichiers du téléphone (`@react-native-documents/picker`) et enregistrant les métadonnées dans `AsyncStorage` sous la clé `@local_documents`.
5. **Partage à proximité (`Document.tsx`)**
   - Interface à onglets **Envoyer**, **Recevoir** et **Historique**.
6. **Réseau Bluetooth Low Energy (`Network.tsx`)**
   - Demande dynamique des permissions Android (`BLUETOOTH_SCAN`, `BLUETOOTH_CONNECT` sur Android 12+, `ACCESS_FINE_LOCATION` sur Android < 12).
   - Scan BLE avec déduplication des appareils par identifiant, affichage du signal RSSI, arrêt automatique après 10 secondes et initialisation paresseuse de `BleManager`.

---

## Permissions Android

Configurées dans `android/app/src/main/AndroidManifest.xml` :

- `android.permission.INTERNET`
- **Android >= 12** : `BLUETOOTH_SCAN` (`android:usesPermissionFlags="neverForLocation"`), `BLUETOOTH_CONNECT`
- **Android < 12** : `BLUETOOTH`, `BLUETOOTH_ADMIN`, `ACCESS_FINE_LOCATION`

---

## Installation et lancement

### Prérequis

- Node.js `>= 22.11.0`
- Yarn
- Environnement React Native Android configuré (JDK, Android SDK, émulateur ou appareil physique avec débogage USB)

### 1. Installer les dépendances

```sh
yarn install
```

### 2. Démarrer Metro

```sh
yarn start
```

### 3. Compiler et lancer sur Android

> Indispensable après l'ajout ou la mise à jour de dépendances natives comme `react-native-ble-plx` ou `@react-native-documents/picker`.

```sh
yarn android
```

### 4. Vérifications utiles

```sh
# Vérification TypeScript
npx tsc --noEmit

# Linter
yarn lint

# Tests unitaires
yarn test
```
