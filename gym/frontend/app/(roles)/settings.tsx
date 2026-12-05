import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppearance } from '@/hooks/use-appearance';

const label = { light: 'Light Mode', dark: 'Dark Mode', system: 'System Default' };

export default function SettingsPage() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { palette, preference } = useAppearance();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: palette.background }} contentContainerStyle={{ paddingTop: insets.top + 14, paddingHorizontal: 18, paddingBottom: 40 }}>
      <TouchableOpacity onPress={() => router.back()} accessibilityLabel="Back from Settings" style={{ paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <MaterialCommunityIcons name="arrow-left" size={23} color={palette.text} />
        <Text style={{ color: palette.text, fontSize: 17, fontWeight: '700' }}>Settings</Text>
      </TouchableOpacity>
      <Text style={{ color: palette.secondary, marginTop: 5, marginBottom: 24 }}>Personalize your NOVA experience</Text>
      <TouchableOpacity onPress={() => router.push('/(roles)/appearance')} accessibilityLabel={`Appearance, ${label[preference]}`} style={{ backgroundColor: palette.surface, borderColor: palette.border, borderWidth: 1, borderRadius: 16, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: palette.elevated, alignItems: 'center', justifyContent: 'center' }}>
          <MaterialCommunityIcons name="theme-light-dark" size={24} color={palette.accent} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: palette.text, fontSize: 16, fontWeight: '700' }}>Appearance</Text>
          <Text style={{ color: palette.secondary, fontSize: 13, marginTop: 3 }}>{label[preference]}</Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={22} color={palette.secondary} />
      </TouchableOpacity>
    </ScrollView>
  );
}
