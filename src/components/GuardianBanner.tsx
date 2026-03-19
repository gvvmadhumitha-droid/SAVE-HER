import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';

interface GuardianBannerProps {
  countdown:    number | null;
  alertSent:    boolean;
  onSimulate:   () => void;
  onDeactivate: () => void;
  style?:       object;
}

export default function GuardianBanner({ 
  countdown, alertSent, onSimulate, onDeactivate, style 
}: GuardianBannerProps) {
  
  let content = <Text style={styles.activeText}>🛡️ Guardian Mode Active</Text>;
  
  if (alertSent) {
    content = <Text style={styles.alertText}>🚨 EMERGENCY ALERT SENT!</Text>;
  } else if (countdown !== null) {
    content = <Text style={styles.warningText}>⚠️ Unsafe detected — {countdown}s</Text>;
  }

  return (
    <View style={[styles.container, style]}>
      <View style={styles.leftContent}>
        {content}
      </View>
      
      <View style={styles.rightContent}>
        {__DEV__ && (
          <TouchableOpacity style={styles.simulateBtn} onPress={onSimulate}>
            <Text style={styles.simulateText}>Simulate</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={onDeactivate} style={styles.closeBtn}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 998,
    height: 52,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: `${Colors.primary}66`, // 40% opacity hex
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  leftContent: {
    flex: 1,
  },
  activeText: {
    ...Typography.sm,
    color: Colors.primary,
    fontWeight: Typography.weightSemiBold,
  },
  warningText: {
    ...Typography.sm,
    color: Colors.danger,
    fontWeight: Typography.weightSemiBold,
  },
  alertText: {
    ...Typography.sm,
    color: Colors.danger,
    fontWeight: Typography.weightBold,
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  simulateBtn: {
    backgroundColor: Colors.warning,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  simulateText: {
    ...Typography.xs,
    color: '#000',
    fontWeight: Typography.weightBold,
  },
  closeBtn: {
    padding: 4,
  },
  closeText: {
    fontSize: 18,
    color: Colors.textMuted,
  }
});
