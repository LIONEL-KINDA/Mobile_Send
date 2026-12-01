import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

export type IconeName =
  | 'bell'
  | 'notifications'
  | 'notifications-outline'
  | 'search'
  | 'search-outline'
  | 'chevron-forward'
  | 'chevron-right'
  | 'chevron-left'
  | 'chevron-down'
  | 'arrow-back'
  | 'cloud-offline'
  | 'cloud-offline-outline'
  | 'home'
  | 'accueil'
  | 'document'
  | 'documents'
  | 'file-text'
  | 'book'
  | 'chat'
  | 'discussions'
  | 'message-circle'
  | 'logo-wechat'
  | 'network'
  | 'reseau'
  | 'wifi'
  | 'profile'
  | 'profil'
  | 'person-sharp'
  | 'danger'
  | 'warning'
  | 'alert'
  | 'alert-circle'
  | 'alert-triangle'
  | 'download'
  | 'sort';

interface IconeProps {
  name: IconeName | string;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

export function Icone({ name, size = 22, color = '#1B2336', style }: IconeProps) {
  // Danger / Alerte / Warning
  if (
    name === 'danger' ||
    name === 'warning' ||
    name === 'alert' ||
    name === 'alert-circle'
  ) {
    const stroke = Math.max(2, size * 0.08);
    const dotSize = Math.max(3, size * 0.1);
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <View
          style={{
            width: size * 0.88,
            height: size * 0.88,
            borderRadius: (size * 0.88) / 2,
            borderWidth: stroke,
            borderColor: color,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Barre verticale d'exclamation */}
          <View
            style={{
              width: stroke,
              height: size * 0.36,
              backgroundColor: color,
              borderRadius: stroke / 2,
              marginBottom: size * 0.08,
            }}
          />
          {/* Point d'exclamation */}
          <View
            style={{
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: color,
            }}
          />
        </View>
      </View>
    );
  }

  // Danger Triangle
  if (name === 'alert-triangle') {
    const stroke = Math.max(2, size * 0.08);
    const dotSize = Math.max(3, size * 0.09);
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        {/* Triangle extérieur */}
        <View
          style={{
            width: size * 0.9,
            height: size * 0.8,
            borderLeftWidth: size * 0.45,
            borderRightWidth: size * 0.45,
            borderBottomWidth: size * 0.8,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: color,
            position: 'absolute',
          }}
        />
        {/* Fond intérieur masqué */}
        <View
          style={{
            width: size * 0.74,
            height: size * 0.65,
            borderLeftWidth: size * 0.37,
            borderRightWidth: size * 0.37,
            borderBottomWidth: size * 0.65,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: '#FAF7F4',
            position: 'absolute',
            top: size * 0.12,
          }}
        />
        {/* Point d'exclamation */}
        <View
          style={{
            width: stroke,
            height: size * 0.26,
            backgroundColor: color,
            borderRadius: stroke / 2,
            position: 'absolute',
            top: size * 0.3,
          }}
        />
        <View
          style={{
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: color,
            position: 'absolute',
            bottom: size * 0.16,
          }}
        />
      </View>
    );
  }

  // Téléchargement / Download
  if (name === 'download') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <Text style={{ fontSize: size * 0.95, color, fontWeight: '700', lineHeight: size + 1 }}>
          ↓
        </Text>
      </View>
    );
  }

  // Tri / Sort
  if (name === 'sort') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <Text style={{ fontSize: size * 0.9, color, fontWeight: '700', lineHeight: size + 1 }}>
          ⇅
        </Text>
      </View>
    );
  }

  // Cloche / Notifications
  if (name === 'bell' || name === 'notifications' || name === 'notifications-outline') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <View
          style={{
            width: size * 0.22,
            height: size * 0.2,
            borderTopLeftRadius: size * 0.11,
            borderTopRightRadius: size * 0.11,
            borderWidth: 1.8,
            borderColor: color,
            marginBottom: -1.5,
          }}
        />
        <View
          style={{
            width: size * 0.65,
            height: size * 0.52,
            borderTopLeftRadius: size * 0.32,
            borderTopRightRadius: size * 0.32,
            borderBottomLeftRadius: 3,
            borderBottomRightRadius: 3,
            borderWidth: 1.8,
            borderColor: color,
          }}
        />
        <View
          style={{
            width: size * 0.8,
            height: 1.8,
            backgroundColor: color,
            borderRadius: 1,
            marginTop: -1,
          }}
        />
        <View
          style={{
            width: size * 0.2,
            height: size * 0.12,
            borderBottomLeftRadius: size * 0.1,
            borderBottomRightRadius: size * 0.1,
            backgroundColor: color,
            marginTop: 1,
          }}
        />
      </View>
    );
  }

  // Loupe / Recherche
  if (name === 'search' || name === 'search-outline') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <View
          style={{
            width: size * 0.64,
            height: size * 0.64,
            borderRadius: (size * 0.64) / 2,
            borderWidth: 2,
            borderColor: color,
            top: -1,
            left: -1,
          }}
        />
        <View
          style={{
            width: 2.2,
            height: size * 0.35,
            backgroundColor: color,
            borderRadius: 1,
            position: 'absolute',
            bottom: 2,
            right: 3,
            transform: [{ rotate: '-45deg' }],
          }}
        />
      </View>
    );
  }

  // Maison / Accueil
  if (name === 'home' || name === 'accueil') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <View
          style={{
            width: size * 0.54,
            height: size * 0.54,
            borderTopWidth: 2.2,
            borderLeftWidth: 2.2,
            borderColor: color,
            transform: [{ rotate: '45deg' }],
            position: 'absolute',
            top: 2,
            borderTopLeftRadius: 2,
          }}
        />
        <View
          style={{
            width: size * 0.72,
            height: size * 0.48,
            borderLeftWidth: 2.2,
            borderRightWidth: 2.2,
            borderBottomWidth: 2.2,
            borderColor: color,
            borderBottomLeftRadius: 2,
            borderBottomRightRadius: 2,
            position: 'absolute',
            bottom: 2,
            alignItems: 'center',
            justifyContent: 'flex-end',
          }}
        >
          <View
            style={{
              width: size * 0.24,
              height: size * 0.26,
              borderTopLeftRadius: 2,
              borderTopRightRadius: 2,
              borderWidth: 1.8,
              borderBottomWidth: 0,
              borderColor: color,
            }}
          />
        </View>
      </View>
    );
  }

  // Document / Documents / File-text / Book
  if (name === 'document' || name === 'documents' || name === 'file-text' || name === 'book') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <View
          style={{
            width: size * 0.66,
            height: size * 0.82,
            borderWidth: 2.2,
            borderColor: color,
            borderRadius: 4,
            borderTopRightRadius: 9,
            paddingTop: size * 0.24,
            paddingHorizontal: size * 0.1,
            justifyContent: 'space-around',
          }}
        >
          <View style={{ height: 1.8, backgroundColor: color, borderRadius: 1 }} />
          <View style={{ height: 1.8, backgroundColor: color, borderRadius: 1 }} />
          <View style={{ height: 1.8, width: '60%', backgroundColor: color, borderRadius: 1 }} />
        </View>
        <View
          style={{
            position: 'absolute',
            top: 3,
            right: size * 0.17,
            width: size * 0.22,
            height: 2,
            backgroundColor: color,
          }}
        />
      </View>
    );
  }

  // Bulle de discussion / Chat
  if (
    name === 'chat' ||
    name === 'discussions' ||
    name === 'message-circle' ||
    name === 'logo-wechat'
  ) {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <View
          style={{
            width: size * 0.78,
            height: size * 0.72,
            borderRadius: size * 0.36,
            borderBottomLeftRadius: 2,
            borderWidth: 2.2,
            borderColor: color,
          }}
        />
      </View>
    );
  }

  // Réseau / Network (Triangle de 3 cercles)
  if (name === 'network' || name === 'reseau' || name === 'wifi') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <View
          style={{
            width: size * 0.26,
            height: size * 0.26,
            borderRadius: (size * 0.26) / 2,
            borderWidth: 2,
            borderColor: color,
            position: 'absolute',
            top: 2,
            zIndex: 2,
            backgroundColor: '#FAF7F4',
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: 2,
            height: size * 0.5,
            backgroundColor: color,
            top: size * 0.22,
            left: size * 0.34,
            transform: [{ rotate: '30deg' }],
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: 2,
            height: size * 0.5,
            backgroundColor: color,
            top: size * 0.22,
            right: size * 0.34,
            transform: [{ rotate: '-30deg' }],
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: size * 0.46,
            height: 2,
            backgroundColor: color,
            bottom: size * 0.12,
          }}
        />
        <View
          style={{
            width: size * 0.26,
            height: size * 0.26,
            borderRadius: (size * 0.26) / 2,
            borderWidth: 2,
            borderColor: color,
            position: 'absolute',
            bottom: 2,
            left: size * 0.14,
            zIndex: 2,
            backgroundColor: '#FAF7F4',
          }}
        />
        <View
          style={{
            width: size * 0.26,
            height: size * 0.26,
            borderRadius: (size * 0.26) / 2,
            borderWidth: 2,
            borderColor: color,
            position: 'absolute',
            bottom: 2,
            right: size * 0.14,
            zIndex: 2,
            backgroundColor: '#FAF7F4',
          }}
        />
      </View>
    );
  }

  // Profil / User
  if (name === 'profile' || name === 'profil' || name === 'person-sharp') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <View
          style={{
            width: size * 0.38,
            height: size * 0.38,
            borderRadius: (size * 0.38) / 2,
            borderWidth: 2.2,
            borderColor: color,
            position: 'absolute',
            top: 2,
          }}
        />
        <View
          style={{
            width: size * 0.74,
            height: size * 0.38,
            borderTopLeftRadius: size * 0.37,
            borderTopRightRadius: size * 0.37,
            borderWidth: 2.2,
            borderBottomWidth: 0,
            borderColor: color,
            position: 'absolute',
            bottom: 2,
          }}
        />
      </View>
    );
  }

  // Flèche et chevrons
  if (name === 'chevron-forward' || name === 'chevron-right') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <Text style={{ fontSize: size, color, fontWeight: '600', lineHeight: size + 2 }}>›</Text>
      </View>
    );
  }

  if (name === 'chevron-left') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <Text style={{ fontSize: size, color, fontWeight: '600', lineHeight: size + 2 }}>‹</Text>
      </View>
    );
  }

  if (name === 'arrow-back') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <Text style={{ fontSize: size, color, fontWeight: '700' }}>←</Text>
      </View>
    );
  }

  if (name === 'chevron-down') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <Text style={{ fontSize: size * 0.9, color, fontWeight: '700' }}>⌄</Text>
      </View>
    );
  }

  if (name === 'cloud-offline' || name === 'cloud-offline-outline') {
    return (
      <View style={[styles.center, { width: size, height: size }, style]}>
        <Text style={{ fontSize: size * 0.8, color }}>☁</Text>
      </View>
    );
  }

  return (
    <View style={[styles.center, { width: size, height: size }, style]}>
      <Text style={{ fontSize: size * 0.75, color }}>•</Text>
    </View>
  );
}

export const Ionicons = Icone;
export default Icone;

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
