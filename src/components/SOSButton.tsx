import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';

interface SOSButtonProps {
  active:  boolean;
  onPress: () => void;
  onPressAlert?: () => void;
  style?:  object;
}

export default function SOSButton({ active, onPress, onPressAlert, style }: SOSButtonProps) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (active) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.25,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.stopAnimation();
      pulseAnim.setValue(1);
    }
  }, [active]);

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity 
        activeOpacity={0.8} 
        onPress={onPress}
        onLongPress={onPressAlert}
        delayLongPress={800}
      >
        <Animated.View style={[
          styles.button, 
          { transform: [{ scale: pulseAnim }] }
        ]}>
          <Ionicons name="alert" size={22} color="#fff" />
        </Animated.View>
      </TouchableOpacity>

      {active && (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>🚨 LIVE SOS ACTIVE</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    zIndex: 999,
    alignItems: 'flex-start',
  },
  banner: {
    backgroundColor: Colors.dangerGlow,
    borderWidth: 1,
    borderColor: Colors.danger,
    borderRadius: 8,
    padding: 8,
    marginTop: 8,
    width: 200,
  },
  bannerText: {
    ...Typography.xs,
    color: Colors.danger,
    fontWeight: Typography.weightBold,
    textAlign: 'center',
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  }
});
