import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppearance, type AppearancePreference } from '@/hooks/use-appearance';

const options: { value: AppearancePreference; title: string; description: string; icon: keyof typeof MaterialCommunityIcons.glyphMap }[] = [
  { value: 'light', title: 'Light Mode', description: 'A bright, clean view for daytime.', icon: 'white-balance-sunny' },
  { value: 'dark', title: 'Dark Mode', description: 'Comfortable contrast in low light.', icon: 'moon-waning-crescent' },
  { value: 'system', title: 'System Default', description: 'Follow your device appearance.', icon: 'cellphone' },
];

export default function AppearancePage() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { palette, preference, scheme, setPreference } = useAppearance();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: palette.background }} contentContainerStyle={{ paddingTop: insets.top + 14, paddingHorizontal: 18, paddingBottom: 40 }}>
      <TouchableOpacity onPress={() => router.back()} accessibilityLabel="Back from Appearance" style={{ paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <MaterialCommunityIcons name="arrow-left" size={23} color={palette.text} />
        <Text style={{ color: palette.text, fontSize: 17, fontWeight: '700' }}>Appearance</Text>
      </TouchableOpacity>
      <Text style={{ color: palette.secondary, marginTop: 5, marginBottom: 24 }}>Choose how NOVA looks on this device</Text>
      <View style={{ gap: 12 }}>
        {options.map((option) => {
          const selected = preference === option.value;
          return (
            <TouchableOpacity key={option.value} onPress={() => setPreference(option.value)} accessibilityRole="radio" accessibilityState={{ selected }} accessibilityLabel={option.title} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18, minHeight: 82, backgroundColor: palette.surface, borderWidth: selected ? 2 : 1, borderColor: selected ? palette.accent : palette.border, borderRadius: 16 }}>
              <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: palette.elevated, alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name={option.icon} size={23} color={palette.accent} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: palette.text, fontSize: 16, fontWeight: '700' }}>{option.title}</Text>
                <Text style={{ color: palette.secondary, fontSize: 12, marginTop: 4 }}>{option.description}</Text>
              </View>
              <MaterialCommunityIcons name={selected ? 'radiobox-marked' : 'radiobox-blank'} size={23} color={selected ? palette.accent : palette.secondary} />
            </TouchableOpacity>
          );
        })}
      </View>
      <Text style={{ color: palette.secondary, fontSize: 12, marginTop: 20, lineHeight: 18 }}>Current appearance: {scheme === 'dark' ? 'Dark' : 'Light'}. Your choice is saved automatically.</Text>
    </ScrollView>
  );
}
