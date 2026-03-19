import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { TimeOfDay } from '@/types';
import { router } from 'expo-router';

interface SearchPanelProps {
  origin:             string;
  destination:        string;
  timeOfDay:          TimeOfDay;
  loading:            boolean;
  guardianActive:     boolean;
  onOriginChange:     (v: string) => void;
  onDestinationChange:(v: string) => void;
  onTimeToggle:       () => void;
  onUseGPS:           () => void;
  onFindRoutes:       () => void;
  onToggleGuardian:   () => void;
}

export default function SearchPanel({
  origin, destination, timeOfDay, loading, guardianActive,
  onOriginChange, onDestinationChange, onTimeToggle,
  onUseGPS, onFindRoutes, onToggleGuardian
}: SearchPanelProps) {
  return (
    <View style={styles.container}>
      <View style={styles.dragHandle} />
      
      <View style={styles.inputContainer}>
        <Ionicons name="location-outline" size={20} color={Colors.primary} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Origin"
          placeholderTextColor={Colors.textDim}
          value={origin}
          onChangeText={onOriginChange}
        />
        <TouchableOpacity style={styles.gpsButton} onPress={onUseGPS}>
          <Ionicons name="locate" size={20} color={Colors.textMuted} />
        </TouchableOpacity>
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="navigate-outline" size={20} color={Colors.danger} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Destination"
          placeholderTextColor={Colors.textDim}
          value={destination}
          onChangeText={onDestinationChange}
        />
      </View>

      <View style={styles.row}>
        <View style={styles.timeToggle}>
          <TouchableOpacity 
            style={[styles.timeBtn, timeOfDay === 'day' && styles.timeBtnActive]}
            onPress={timeOfDay !== 'day' ? onTimeToggle : undefined}
          >
            <Text style={[styles.timeText, timeOfDay === 'day' && styles.timeTextActive]}>☀️ Day</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.timeBtn, timeOfDay === 'night' && styles.timeBtnActive]}
            onPress={timeOfDay !== 'night' ? onTimeToggle : undefined}
          >
            <Text style={[styles.timeText, timeOfDay === 'night' && styles.timeTextActive]}>🌙 Night</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.findBtn} 
          onPress={onFindRoutes}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.findBtnText}>Find Safe Routes</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.guardianRow}>
        <TouchableOpacity 
          style={[styles.guardianBtn, guardianActive && styles.guardianBtnActive]} 
          onPress={onToggleGuardian}
        >
          <Text style={[styles.guardianBtnText, guardianActive && styles.guardianBtnTextActive]}>
            {guardianActive ? '🛡️ Guardian Active' : '🛡️ Enable Guardian Mode'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/guardian-setup')} style={styles.settingsBtn}>
          <Ionicons name="settings-outline" size={20} color={Colors.textMuted} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 10,
    paddingBottom: 10,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.surfaceBorder,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceHigh,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    height: 48,
    paddingHorizontal: 12,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    ...Typography.base,
    color: Colors.text,
  },
  gpsButton: {
    padding: 4,
  },
  timeToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceHigh,
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
  },
  timeBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  timeBtnActive: {
    backgroundColor: Colors.surfaceBorder,
  },
  timeText: {
    ...Typography.sm,
    color: Colors.textMuted,
  },
  timeTextActive: {
    color: Colors.text,
    fontWeight: Typography.weightSemiBold,
  },
  findBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  findBtnText: {
    ...Typography.md,
    color: '#fff',
    fontWeight: Typography.weightBold,
  },
  guardianRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  guardianBtn: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  guardianBtnActive: {
    backgroundColor: Colors.primary,
  },
  guardianBtnText: {
    ...Typography.sm,
    color: Colors.primary,
    fontWeight: Typography.weightSemiBold,
  },
  guardianBtnTextActive: {
    color: '#fff',
  },
  settingsBtn: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderColor: Colors.surfaceBorder,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surfaceHigh,
  }
});
